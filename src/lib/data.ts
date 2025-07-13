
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

export const allIngredients: IngredientAdmin[] = [
    { id: '1', name: 'Egg', categoryId: '1', packSizes: [{ size: 30, uom: 'each', remarks: 'Tray 30-pack' }, { size: 18, uom: 'each', remarks: '18-pack carton' }] },
    { id: '2', name: 'Sausage', categoryId: '2', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg B2B bag' }, { size: 200, uom: 'g', remarks: '200g retail' }] },
    { id: '3', name: 'Chicken Breast', categoryId: '3', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg tray fresh' }, { size: 5, uom: 'kg', remarks: '5kg chilled bag' }] },
    { id: '4', name: 'Beef Mince', categoryId: '4', packSizes: [{ size: 400, uom: 'g', remarks: '400g retail packs' }, { size: 1, uom: 'kg', remarks: '1kg family pack' }, { size: 5, uom: 'kg', remarks: '5kg bulk' }] },
    { id: '5', name: 'White Bread', categoryId: '5', packSizes: [{ size: 700, uom: 'g', remarks: 'Loaf' }] },
    { id: '6', name: 'Butter', categoryId: '9', packSizes: [{ size: 250, uom: 'g', remarks: '250g block' }, { size: 500, uom: 'g', remarks: '500g block' }, { size: 5, uom: 'kg', remarks: '5kg bulk brick' }] },
    { id: '7', name: 'White Sugar', categoryId: '10', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg retail' }, { size: 10, uom: 'kg', remarks: '10kg bulk bag' }] },
    { id: '8', name: 'Oats', categoryId: '11', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg bag' }, { size: 5, uom: 'kg', remarks: '5kg bulk' }] },
    { id: '9', name: 'Corn Flakes', categoryId: '12' },
    { id: '10', name: 'Potato', categoryId: '13', packSizes: [{ size: 2.5, uom: 'kg', remarks: '2.5kg bag' }, { size: 10, uom: 'kg', remarks: '10kg bulk' }] },
    { id: '11', name: 'Carrots', categoryId: '14', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg bag' }, { size: 5, uom: 'kg', remarks: '5kg bulk' }] },
    { id: '12', name: 'Apples', categoryId: '15', packSizes: [{ size: 1, uom: 'each' }, { size: 1, uom: 'kg', remarks: '1kg bags' }] },
    { id: '13', name: 'Strawberry Jam', categoryId: '16' },
    { id: '14', name: 'Coffee', categoryId: '17' },
    { id: '15', name: 'Salt', categoryId: '21', packSizes: [{ size: 500, uom: 'g', remarks: '500g fine table salt' }, { size: 1, uom: 'kg', remarks: '1kg coarse' }, { size: 25, uom: 'kg', remarks: '25kg bulk industrial' }] },
    { id: '16', name: 'Tomatoes', categoryId: '14', packSizes: [{ size: 410, uom: 'g', remarks: '410g tin crushed' }, { size: 1, uom: 'kg', remarks: '1kg passata' }] },
    { id: '17', name: 'Baguette', categoryId: '5', packSizes: [{ size: 250, uom: 'g' }] },
    { id: '18', name: 'Garlic', categoryId: '14' },
    { id: '19', name: 'Basil', categoryId: '21' },
    { id: '20', name: 'Whole Chicken', categoryId: '4' },
    { id: '21', name: 'Lemon', categoryId: '15', packSizes: [{ size: 1, uom: 'each' }, { size: 500, uom: 'ml', remarks: '500ml juice' }] },
    { id: '22', name: 'Rosemary', categoryId: '21' },
    { id: '23', name: 'Olive Oil', categoryId: '9', packSizes: [{ size: 750, uom: 'ml' }, { size: 5, uom: 'lt' }, { size: 25, uom: 'lt', remarks: '25L B2B tins' }] },
    { id: '24', name: 'Arborio Rice', categoryId: '13' },
    { id: '25', name: 'Mushrooms', categoryId: '14', packSizes: [{ size: 250, uom: 'g', remarks: '250g punnet' }, { size: 1, uom: 'kg', remarks: '1kg box' }] },
    { id: '26', name: 'Parmesan Cheese', categoryId: '8', packSizes: [{ size: 200, uom: 'g', remarks: '200g block' }, { size: 1, uom: 'kg', remarks: '1kg block' }, { size: 2, uom: 'kg', remarks: '2kg block (jobber)' }] },
    { id: '27', name: 'Dark Chocolate', categoryId: '20', packSizes: [{ size: 100, uom: 'g', remarks: '100g bar' }, { size: 200, uom: 'g', remarks: '200g block' }, { size: 5, uom: 'kg', remarks: '5kg couverture (B2B)' }] },
    { id: '28', name: 'Flour', categoryId: '20', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg bag' }, { size: 10, uom: 'kg', remarks: '10kg bulk sack' }] },
    { id: '29', name: 'Fresh Thyme', categoryId: '21' },
    { id: '30', name: 'Black Pepper', categoryId: '21' },
    { id: '31', name: 'Onion', categoryId: '14' },
    { id: '32', name: 'Lasagne Sheets', categoryId: '13' },
    { id: '33', name: 'Milk', categoryId: '7' },
    { id: '34', name: 'Nutmeg', categoryId: '21' },
    { id: '35', name: 'Beef Stock', categoryId: '10' },
    { id: '36', name: 'Gruyère Cheese', categoryId: '8' },
    { id: '37', name: 'Cream', categoryId: '7' },
    { id: '38', name: 'Vanilla Pod', categoryId: '21' },
    { id: '39', name: 'Caster Sugar', categoryId: '10' },
    { id: '40', name: 'Bacon', categoryId: '2' },
    { id: '41', name: 'Cheddar Cheese', categoryId: '8' },
    { id: '42', name: 'Leeks', categoryId: '14' },
    { id: '43', name: 'Bay Leaves', categoryId: '21' },
    { id: '44', name: 'Parsley', categoryId: '21' },
    { id: '45', name: 'White Wine', categoryId: '17' },
    { id: '46', name: 'Fish Stock', categoryId: '10' },
    { id: '47', name: 'Hake', categoryId: '5' },
    { id: '48', name: 'Potatoes', categoryId: '13' },
    { id: '49', name: 'Celery', categoryId: '14' },
    { id: '50', name: 'Chicken Stock', categoryId: '10' },
    { id: '51', name: 'Vegetable Oil', categoryId: '9' },
    { id: '52', name: 'Sweetcorn', categoryId: '14' },
    { id: '53', name: 'Red Onion', categoryId: '14' },
    { id: '54', name: 'Coriander', categoryId: '21' },
    { id: '55', name: 'Chilli', categoryId: '21' },
    { id: '56', name: 'Avocado', categoryId: '15' },
    { id: '57', name: 'Lime', categoryId: '15' },
    { id: '58', name: 'Mayonnaise', categoryId: '19' },
    { id: '59', name: 'Prawns', categoryId: '5' },
    { id: '60', name: 'Brandy', categoryId: '17' },
    { id: '61', name: 'Tomato Paste', categoryId: '19' },
    { id: '62', name: 'Cayenne Pepper', categoryId: '21' },
    { id: '63', name: 'Lettuce', categoryId: '14' },
    { id: '64', name: 'Cucumber', categoryId: '14' },
    { id: '65', name: 'Feta Cheese', categoryId: '8' },
    { id: '66', name: 'Olives', categoryId: '19' },
    { id: '67', name: 'Vinaigrette Dressing', categoryId: '19' },
    { id: '68', name: 'Croutons', categoryId: '5' },
    { id: '69', name: 'Chicken Fillets', categoryId: '4' },
    { id: '70', name: 'Cos Lettuce', categoryId: '14' },
    { id: '71', name: 'Anchovy Fillets', categoryId: '5' },
    { id: '72', name: 'Dijon Mustard', categoryId: '19' },
    { id: '73', name: 'Beef Fillet', categoryId: '4' },
    { id: '74', name: 'Soy Sauce', categoryId: '19' },
    { id: '75', name: 'Honey', categoryId: '10' },
    { id: '76', name: 'Ginger', categoryId: '21' },
    { id: '77', name: 'Sesame Oil', categoryId: '9' },
    { id: '78', name: 'Spaghetti', categoryId: '13' },
    { id: '79', name: 'Pancetta', categoryId: '2' },
    { id: '80', name: 'Beef Shin', categoryId: '4' },
    { id: '81', name: 'Red Wine', categoryId: '17' },
    { id: '82', name: 'Veal Stock', categoryId: '10' },
    { id: '83', name: 'Lamb Shank', categoryId: '4' },
    { id: '84', name: 'Rosemary', categoryId: '21' },
    { id: '85', name: 'Pork Belly', categoryId: '4' },
    { id: '86', name: 'Star Anise', categoryId: '21' },
    { id: '87', name: 'Cinnamon Stick', categoryId: '21' },
    { id: '88', name: 'Fennel Seeds', categoryId: '21' },
    { id: '89', name: 'Salmon', categoryId: '5' },
    { id: '90', name: 'Dill', categoryId: '21' },
    { id: '91', name: 'Crème Fraîche', categoryId: '7' },
    { id: '92', name: 'Asparagus', categoryId: '14' },
    { id: '93', name: 'Ricotta', categoryId: '8' },
    { id: '94', name: 'Spinach', categoryId: '14' },
    { id: '95', name: 'Shortcrust Pastry', categoryId: '20' },
    { id: '96', name: 'Icing Sugar', categoryId: '10' },
    { id: '97', name: 'Almonds', categoryId: '20' },
    { id: '98', name: 'Gelatine', categoryId: '20' },
    { id: '99', name: 'Berries', categoryId: '15' },
    { id: '100', name: 'Puff Pastry', categoryId: '20' },
    { id: '101', name: 'Sponge Fingers', categoryId: '20' },
    { id: '102', name: 'Mascarpone', categoryId: '8' },
    { id: '103', name: 'Cocoa Powder', categoryId: '20' },
    { id: '104', name: 'Bread Flour', categoryId: '20' },
    { id: '105', name: 'Yeast', categoryId: '20' },
    { id: '106', name: 'Brown Sugar', categoryId: '10' },
    { id: '107', name: 'Cinnamon', categoryId: '21' },
    { id: '108', name: 'Raisins', categoryId: '15' },
    { id: '109', name: 'Pecan Nuts', categoryId: '20' },
    { id: '110', name: 'Yoghurt Plain', categoryId: '7' },
    { id: '111', name: 'Aubergine', categoryId: '14' },
    { id: '112', name: 'Green Beans', categoryId: '14' },
    { id: '113', name: 'Peppers Red Sweet', categoryId: '14' },
    { id: '114', name: 'Terrine', categoryId: '19' },
    { id: '115', name: 'Large Trout', categoryId: '5' },
    { id: '116', name: 'Lemon Zest', categoryId: '21' },
    { id: '117', name: 'Pepper Corns', categoryId: '21' },
    { id: '118', name: 'Juniper Berries', categoryId: '21' },
    { id: '119', name: 'Sugar Demerara', categoryId: '10' },
    { id: '120', name: 'Green Figs', categoryId: '15' },
    { id: '121', name: 'Slaked Lime', categoryId: '19' },
    { id: '122', name: 'Cake Flour', categoryId: '20' },
    { id: '123', name: 'Cheese Mature', categoryId: '8' },
    { id: '124', name: 'Spinach Chopped Frozen', categoryId: '14' },
    { id: '125', name: 'Mustard Wholegrain', categoryId: '19' },
    { id: '126', name: 'Milk Low fat', categoryId: '7' },
    { id: '127', name: 'Foie Gras', categoryId: '4' },
    { id: '128', name: 'Ham Lean', categoryId: '4' },
    { id: '129', name: 'Fat Pork Hard', categoryId: '4' },
    { id: '130', name: 'Milk Full Cream Fresh', categoryId: '7' },
    { id: '131', name: 'Pickled Tonge', categoryId: '4' },
    { id: '132', name: 'Pistachio Nuts', categoryId: '20' },
    { id: '133', name: 'Unsalted Butter', categoryId: '9' },
    { id: '134', name: 'Veal', categoryId: '4' },
    { id: '135', name: 'Granular Sugar', categoryId: '10' },
    { id: '136', name: 'Chilli Pepper Flakes', categoryId: '21' },
    { id: '137', name: 'Mustard Seeds', categoryId: '21' },
    { id: '138', name: 'Sultanas', categoryId: '15' },
    { id: '139', name: 'Vinegar White', categoryId: '19' },
    { id: '140', name: 'Clove', categoryId: '21' },
    { id: '141', name: 'Sugar Soft Brown', categoryId: '10' },
    { id: '142', name: 'Nectarines Fresh', categoryId: '15' },
    { id: '143', name: 'Vanilla Essence', categoryId: '21' },
    { id: '144', name: 'Paw-Paw', categoryId: '15' },
    { id: '145', name: 'Oil Olive', categoryId: '9' },
    { id: '146', name: 'Sweet Potatoes', categoryId: '14' },
    { id: '147', name: 'Fat Vegetable', categoryId: '9' },
    { id: '148', name: 'Golden Syrup', categoryId: '10' },
    { id: '149', name: 'Thyme Fresh', categoryId: '21' },
    { id: '150', name: 'Sage Fresh', categoryId: '21' },
    { id: '151', name: 'Sherry', categoryId: '17' },
    { id: '152', name: 'Tofu', categoryId: '16' },
    { id: '153', name: 'Lettuce Mixed', categoryId: '14' },
    { id: '154', name: 'Stock Vegetable', categoryId: '10' },
    { id: '155', name: 'Tomatoes Sundried', categoryId: '14' },
    { id: '156', name: 'Cumin Ground', categoryId: '21' },
    { id: '157', name: 'Kidney Beans Dried', categoryId: '16' },
    { id: '158', name: 'Oregano', categoryId: '21' },
    { id: '159', name: 'Tomato Puree', categoryId: '19' },
    { id: '160', name: 'Marjoram', categoryId: '21' },
    { id: '161', name: 'Polenta', categoryId: '13' },
    { id: '162', name: 'Anchovy Paste', categoryId: '19' },
    { id: '163', name: 'Demi Glace', categoryId: '10' },
    { id: '164', name: 'Marhiran', categoryId: '21' },
    { id: '165', name: 'Veal Mince', categoryId: '4' },
    { id: '166', name: 'Chilli Puree', categoryId: '19' },
    { id: '167', name: 'Rice Vinger', categoryId: '19' },
    { id: '168', name: 'Balsamic Vinger', categoryId: '19' },
    { id: '169', name: 'Shallots', categoryId: '14' },
    { id: '170', name: 'Bicarbonate Of Soda', categoryId: '20' },
    { id: '171', name: 'Coconut', categoryId: '15' },
    { id: '172', name: 'Fruit Cake Mix Dried', categoryId: '15' },
    { id: '173', name: 'Flour Whole Wheat', categoryId: '20' },
    { id: '174', name: 'Syrup', categoryId: '10' },
    { id: '175', name: 'Cornmeal', categoryId: '13' },
    { id: '176', name: 'Whole Corn Kernels', categoryId: '13' },
    { id: '177', name: 'Pork Fillet', categoryId: '4' },
    { id: '178', name: 'Lamb Chops', categoryId: '4' },
    { id: '179', name: 'Raw Veal Bones', categoryId: '4' },
    { id: '180', name: 'Turkey Liver', categoryId: '4' },
    { id: '181', name: 'Turkey Whole', categoryId: '4' },
    { id: '182', name: 'Salt Sea', categoryId: '21' },
    { id: '183', name: 'Saltpetre', categoryId: '21' },
    { id: '184', name: 'Venison Meat', categoryId: '4' },
    { id: '185', name: 'Lamb Kidneys', categoryId: '4' },
    { id: '186', name: 'Lamb Hearts', categoryId: '4' },
    { id: '187', name: 'Mirepoix', categoryId: '14' },
    { id: '188', name: 'Shellfish (Shrimp, Crab, Etc.)', categoryId: '5' },
    { id: '189', name: 'Tune Steak', categoryId: '5' },
    { id: '190', name: 'Lobster', categoryId: '5' },
    { id: '191', name: 'Dry White Wine', categoryId: '17' },
    { id: '192', name: 'Spring Onions', categoryId: '14' },
    { id: '193', name: 'Chorizo Sausage', categoryId: '2' },
    { id: '194', name: 'Dry Wine', categoryId: '17' },
    { id: '195', name: 'Tarragon', categoryId: '21' },
    { id: '196', name: 'White Wine Vinegar', categoryId: '19' },
    { id: '197', name: 'Gravel And Dust (Dessert)', categoryId: '20' },
    { id: '198', name: 'Gravel And Dust (Savoury)', categoryId: '20' },
    { id: '199', name: 'Vinegar', categoryId: '19' },
    { id: '200', name: 'Chocolate', categoryId: '20' },
    { id: '201', name: 'Ground Almonds', categoryId: '20' },
    { id: '202', name: 'Berries Frozen', categoryId: '15' },
    { id: '203', name: 'Ginger Ground', categoryId: '21' },
    { id: '204', name: 'Chutney', categoryId: '19' },
    { id: '205', name: 'Curry Powder', categoryId: '21' },
    { id: '206', name: 'Ginger Root', categoryId: '21' },
    { id: '207', name: 'Mutton Stock Cubes', categoryId: '10' },
    { id: '208', name: 'Gelatine Leaves', categoryId: '20' },
    { id: '209', name: 'St Honorê Cream Fresh', categoryId: '7' },
    { id: '210', name: 'Glycerine', categoryId: '19' },
    { id: '211', name: 'Mixed Peel', categoryId: '15' },
    { id: '212', name: 'Mixed Spice', categoryId: '21' },
    { id: '213', name: 'Almod Paste', categoryId: '20' },
    { id: '214', name: 'Royal Icing', categoryId: '20' },
    { id: '215', name: 'Salt Coarse', categoryId: '21' },
    { id: '216', name: 'Milk Condensed', categoryId: '7' },
    { id: '217', name: 'Suet', categoryId: '9' },
    { id: '218', name: 'Peel', categoryId: '15' },
    { id: '219', name: 'Rum', categoryId: '17' },
    { id: '220', name: 'Cheese Cream', categoryId: '8' },
    { id: '221', name: 'Gelatine Powder', categoryId: '20' },
    { id: '222', name: 'Tennis Biscuits', categoryId: '6' },
    { id: '223', name: "Bailey's Irish Cream Fresh Liqueur", categoryId: '17' },
    { id: '224', name: 'Fruit Syrup', categoryId: '10' },
    { id: '225', name: 'Fruits', categoryId: '15' },
    { id: '226', name: 'Cucumber English', categoryId: '14' },
    { id: '227', name: 'Garlic Fresh', categoryId: '14' },
    { id: '228', name: 'Lemon Juice', categoryId: '18' },
    { id: '229', name: 'Mint Leaves', categoryId: '21' },
    { id: '230', name: 'Chives', categoryId: '21' },
    { id: '231', name: 'Pepper Black Peppercorns', categoryId: '21' },
    { id: '232', name: 'Chicken Flesh', categoryId: '4' },
    { id: '233', name: 'Pork', categoryId: '4' },
    { id: '234', name: 'Fruit Fresh', categoryId: '15' },
    { id: '235', name: 'Mangoes Fresh', categoryId: '15' },
    { id: '236', name: 'Apples Fresh', categoryId: '15' },
    { id: '237', name: 'Margarine', categoryId: '9' },
    { id: '238', name: 'Flour Self Raising', categoryId: '20' },
    { id: '239', name: 'Orange Juice', categoryId: '18' },
    { id: '240', name: 'Beetroot', categoryId: '14' },
    { id: '241', name: 'Cashew Nuts', categoryId: '20' },
    { id: '242', name: 'Onion Red', categoryId: '14' },
    { id: '243', name: 'Sesame Seeds', categoryId: '21' },
    { id: '244', name: 'Chilli Powder', categoryId: '21' },
    { id: '245', name: 'Peas', categoryId: '14' },
    { id: '246', name: 'Sage', categoryId: '21' },
    { id: '247', name: 'Tomato Sauce', categoryId: '19' },
    { id: '248', name: 'White Fish', categoryId: '5' },
    { id: '249', name: 'Breadcrumbs', categoryId: '5' },
    { id: '250', name: 'Ricotta Cheese', categoryId: '8' },
    { id: '251', name: 'Duck Breast', categoryId: '4' },
    { id: '252', name: 'Orange Fresh', categoryId: '15' },
    { id: '253', name: 'Rice Flour', categoryId: '13' },
    { id: '254', name: 'Coconut Milk', categoryId: '7' },
    { id: '255', name: 'Pumpkin', categoryId: '14' },
    { id: '256', name: 'Spinach Leaves', categoryId: '14' },
    { id: '257', name: 'Baking Powder', categoryId: '20' },
    { id: '258', name: 'Leg Of Lamb', categoryId: '4' },
    { id: '259', name: 'Paprika', categoryId: '21' },
    { id: '260', name: 'Pepper Cayenne', categoryId: '21' },
    { id: '261', name: 'Chestnuts', categoryId: '20' },
    { id: '262', name: 'Chipolata Sausages', categoryId: '2' },
    { id: '263', name: 'Cranberries', categoryId: '15' },
    { id: '264', name: 'Sausage Meat', categoryId: '2' },
    { id: '265', name: 'Rocket Leaves', categoryId: '14' },
    { id: '266', name: 'Cornflour', categoryId: '13' },
    { id: '267', name: 'Demi- Glace', categoryId: '10' },
    { id: '268', name: 'Watercress', categoryId: '14' },
    { id: '269', name: 'Potatoes Baby', categoryId: '13' },
    { id: '270', name: 'Tomatoes Cocktail', categoryId: '14' },
    { id: '271', name: 'Mustard English', categoryId: '19' },
    { id: '272', name: 'Calamari', categoryId: '5' },
    { id: '273', name: 'Mussels', categoryId: '5' },
    { id: '274', name: 'Rice', categoryId: '13' },
    { id: '275', name: 'Chicken Bones', categoryId: '4' },
    { id: '276', name: 'Beef Bones', categoryId: '4' },
    { id: '277', name: 'Coriander', categoryId: '21' },
    { id: '278', name: 'Almond Essence', categoryId: '21' },
    { id: '279', name: 'Masala', categoryId: '21' },
    { id: '280', name: 'Turmeric', categoryId: '21' },
    { id: '281', name: 'Cherries', categoryId: '15' },
    { id: '282', name: 'Espresso', categoryId: '17' },
    { id: '283', name: 'Hazelnut', categoryId: '20' },
    { id: '284', name: 'Currants', categoryId: '15' },
    { id: '285', name: 'Lard', categoryId: '9' },
    { id: '286', name: 'Water', categoryId: '19' },
    { id: '287', name: 'Herbs', categoryId: '21' },
    { id: '288', name: 'Chocolate Baking', categoryId: '20' },
    { id: '289', name: 'Fish', categoryId: '5' },
    { id: '290', name: 'Onions', categoryId: '14' },
    { id: '291', name: 'Mushrooms Button', categoryId: '14' },
    { id: '292', name: 'Tabasco Sauce', categoryId: '19' },
    { id: '293', name: 'Chicken Breasts', categoryId: '4' },
    { id: '294', name: 'Chicken Breast Fillets', categoryId: '4' },
    { id: '295', name: 'Beef Mince Lean', categoryId: '4' },
    { id: '296', name: 'Stock', categoryId: '10' },
    { id: '297', name: 'Coriander Leaves', categoryId: '21' },
    { id: '298', name: 'Pepper Ground Black', categoryId: '21' },
    { id: '299', name: 'Eggs Fresh', categoryId: '1' },
    { id: '300', name: 'Cream Fresh', categoryId: '7' },
    { id: '301', name: 'Sugar Brown', categoryId: '10' },
    { id: '302', name: 'Orange Juice', categoryId: '18' },
    { id: '303', name: 'Leeks Fresh', categoryId: '14' },
    { id: '304', name: 'Carrots Fresh', categoryId: '14' },
    { id: '305', name: 'Parsley Fresh', categoryId: '21' },
    { id: '306', name: 'Lettuce Mixed', categoryId: '14' },
    { id: '307', name: 'Cheese', categoryId: '8' },
    { id: '308', name: 'Cheese Parmesan', categoryId: '8' },
    { id: '309', name: 'Oil', categoryId: '9' },
    { id: '310', name: 'Pepper', categoryId: '21' },
    { id: '311', name: 'Cake Flour', categoryId: '20' },
    { id: '312', name: 'Sugar', categoryId: '10' },
    { id: '313', name: 'Chicken', categoryId: '4' },
    { id: '314', name: 'Chorizo Sausage', categoryId: '2' },
    { id: '315', name: 'Tomato', categoryId: '14' },
    { id: '316', name: 'Spring Onions', categoryId: '14' },
    { id: '317', name: 'Tarragon', categoryId: '21' },
    { id: '318', name: 'Coriander', categoryId: '21' },
    { id: '319', name: 'Cake Flour', categoryId: '20' },
    { id: '320', name: 'Lemon Zest', categoryId: '21' },
    { id: '321', name: 'Golden Syrup', categoryId: '10' },
    { id: '322', name: 'Salt', categoryId: '21' },
    { id: '323', name: 'Coconut', categoryId: '15' },
    { id: '324', name: 'Almond Essence', categoryId: '21' },
    { id: '325', name: 'Hazelnut', categoryId: '20' },
    { id: '326', name: 'Mixed Spice', categoryId: '21' },
    { id: '327', name: 'Thyme', categoryId: '21' },
    { id: '328', name: 'Thyme', categoryId: '21' },
    { id: '329', name: 'Mirepoix', categoryId: '14' },
    { id: '330', name: 'Fish', categoryId: '5' },
    { id: '331', name: 'Demi Glace', categoryId: '10' },
    { id: '332', name: 'Turkey Liver', categoryId: '4' },
    { id: '333', name: 'Sesame Seeds', categoryId: '21' },
    { id: '334', name: 'Lettuce Mixed', categoryId: '14' },
    { id: '335', name: 'Raw Veal Bones', categoryId: '4' },
    { id: '336', name: 'Beef Stock', categoryId: '10' },
];

const findRecipeCategory = (name: string) => allRecipeCategories.find(c => c.name === name)!;
const findCourse = (name: string) => allCourses.find(c => c.name === name)!;

export const allRecipes: Recipe[] = [
    {
        id: '1', name: 'Cold Cucumber Soup', description: 'A refreshing cold soup.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '110', type: 'ingredient', quantity: 250, uom: 'ml' }, { id: '228', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '227', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: '50', type: 'ingredient', quantity: 500, uom: 'ml' }, { id: '290', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '226', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '229', type: 'ingredient', quantity: 4, uom: 'each' }
        ]
    },
    {
        id: '2', name: 'Cold Vegetable Terrine', description: 'A layered vegetable terrine.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '303', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '112', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '98', type: 'ingredient', quantity: 5, uom: 'each' }, { id: '299', type: 'ingredient', quantity: 9, uom: 'each' }, { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '114', type: 'ingredient', quantity: 2500, uom: 'ml' }, { id: '25', type: 'ingredient', quantity: 0.375, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 0.75, uom: 'ml' },
            { id: '34', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '111', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '113', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: '6', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: '36', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '304', type: 'ingredient', quantity: 0.5, uom: 'g' }
        ]
    },
    {
        id: '3', name: 'Aspic Trout', description: 'Trout in a savory jelly.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '102', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '117', type: 'ingredient', quantity: 6, uom: 'each' }, { id: '290', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '116', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '228', type: 'ingredient', quantity: 0.075, uom: 'ml' },
            { id: '115', type: 'ingredient', quantity: 390, uom: 'g' }, { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '45', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: '230', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '43', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '208', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: '226', type: 'ingredient', quantity: 0.15, uom: 'g' }
        ]
    },
    {
        id: '4', name: 'Oak Smoked Chicken Breasts', description: 'Smoked chicken with a delicate flavor.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '118', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '293', type: 'ingredient', quantity: 0.7, uom: 'g' }, { id: '43', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: '15', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '231', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '119', type: 'ingredient', quantity: 0.15, uom: 'g' }
        ]
    },
    {
        id: '5', name: 'Green Fig Preserve (Confit)', description: 'Sweet preserved green figs.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '286', type: 'ingredient', quantity: 1500, uom: 'ml' }, { id: '121', type: 'ingredient', quantity: 0.025, uom: 'ml' }, { id: '312', type: 'ingredient', quantity: 1250, uom: 'g' },
            { id: '120', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: '228', type: 'ingredient', quantity: 0.02, uom: 'ml' }
        ]
    },
    {
        id: '6', name: 'Lemon And Lime Sorbet', description: 'A zesty and refreshing sorbet.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '312', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '286', type: 'ingredient', quantity: 0.5, uom: 'ml' }, { id: '21', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: '299', type: 'ingredient', quantity: 1, uom: 'each' }
        ]
    },
    {
        id: '7', name: 'Braised Spinach And Mushroom Roulade', description: 'A savory roulade with spinach and mushrooms.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 4, uom: 'each' }, { id: '122', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: '291', type: 'ingredient', quantity: 0.225, uom: 'g' },
            { id: '125', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '124', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '123', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '6', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '126', type: 'ingredient', quantity: 0.15, uom: 'ml' }, { id: '34', type: 'ingredient', quantity: 0.003, uom: 'g' },
            { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '8', name: 'Chicken Galantine Coated With White Chaud Froid', description: 'An elegant chicken dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '98', type: 'ingredient', quantity: 10, uom: 'each' }, { id: '128', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '129', type: 'ingredient', quantity: 0.95, uom: 'g' },
            { id: '127', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.07, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: '130', type: 'ingredient', quantity: 1000, uom: 'ml' }, { id: '133', type: 'ingredient', quantity: 0.07, uom: 'g' }, { id: '233', type: 'ingredient', quantity: 0.35, uom: 'g' },
            { id: '132', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: '131', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 1000, uom: 'ml' },
            { id: '134', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: '40', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '25', type: 'ingredient', quantity: 0.04, uom: 'g' },
            { id: '40', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '20', type: 'ingredient', quantity: 1800, uom: 'g' }, { id: '50', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: '232', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: '9', name: 'Granita', description: 'A semi-frozen dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '135', type: 'ingredient', quantity: 0.75, uom: 'g' }, { id: '234', type: 'ingredient', quantity: 0.454, uom: 'g' }, { id: '286', type: 'ingredient', quantity: 0.25, uom: 'ml' }
        ]
    },
    {
        id: '10', name: 'Mango Chutney', description: 'A sweet and spicy chutney.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '235', type: 'ingredient', quantity: 1500, uom: 'g' }, { id: '312', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '227', type: 'ingredient', quantity: 0.004, uom: 'g' },
            { id: '138', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '137', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '76', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '290', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '139', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: '136', type: 'ingredient', quantity: 0.0065, uom: 'g' }
        ]
    },
    {
        id: '11', name: 'Apple Crumble', description: 'A comforting dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '6', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: '312', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '140', type: 'ingredient', quantity: 0.004, uom: 'g' },
            { id: '312', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: '141', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '236', type: 'ingredient', quantity: 0.6, uom: 'g' },
            { id: '237', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.175, uom: 'g' }
        ]
    },
    {
        id: '12', name: 'Upside Down Nectarine Flan', description: 'A fruity and delicious flan.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '238', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 3, uom: 'each' }, { id: '6', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '130', type: 'ingredient', quantity: 0.07, uom: 'ml' }, { id: '39', type: 'ingredient', quantity: 0.083, uom: 'g' }, { id: '142', type: 'ingredient', quantity: 0.852, uom: 'g' },
            { id: '143', type: 'ingredient', quantity: 0.005, uom: 'ml' }, { id: '300', type: 'ingredient', quantity: 0.25, uom: 'ml' }
        ]
    },
    {
        id: '13', name: 'Paw-Paw Mouse', description: 'A light and fruity mousse.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '75', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '144', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 0.15, uom: 'ml' },
            { id: '144', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: '14', name: 'Beetroot Crisps', description: 'A healthy and crunchy snack.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '240', type: 'ingredient', quantity: 3, uom: 'each' }, { id: '145', type: 'ingredient', quantity: 30, uom: 'ml' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '15', name: 'Caramelised Sweet Potato', description: 'A sweet and savory side dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '301', type: 'ingredient', quantity: 0.11, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.058, uom: 'g' }, { id: '239', type: 'ingredient', quantity: 0.7, uom: 'ml' },
            { id: '146', type: 'ingredient', quantity: 0.228, uom: 'g' }
        ]
    },
    {
        id: '16', name: 'Spinach And Feta Quiche', description: 'A classic savory tart.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '227', type: 'ingredient', quantity: 0.012, uom: 'g' },
            { id: '65', type: 'ingredient', quantity: 0.125, uom: 'g' },
            { id: '41', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.001, uom: 'g' },
            { id: '25', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '6', type: 'ingredient', quantity: 0.115, uom: 'g' },
            { id: '130', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: '310', type: 'ingredient', quantity: 0.001, uom: 'g' },
            { id: '94', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: '290', type: 'ingredient', quantity: 0.11, uom: 'g' },
            { id: '147', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '299', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: '6', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '122', type: 'ingredient', quantity: 250, uom: 'g' }
        ]
    },
    {
        id: '17', name: 'Pecan Nut Tart', description: 'A sweet and nutty tart.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '301', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '109', type: 'ingredient', quantity: 0.375, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.045, uom: 'g' },
            { id: '148', type: 'ingredient', quantity: 0.2, uom: 'ml' }, { id: '299', type: 'ingredient', quantity: 3, uom: 'each' }, { id: '299', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: '39', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.045, uom: 'g' }
        ]
    },
    {
        id: '18', name: 'Potato Duchess', description: 'Elegant piped potatoes.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '48', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: '15', type: 'ingredient', quantity: 0.001, uom: 'g' }, { id: '310', type: 'ingredient', quantity: 0.001, uom: 'g' }
        ]
    },
    {
        id: '19', name: 'Lancashire Hot Pot', description: 'A hearty British stew.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '290', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '43', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '48', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: '178', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: '304', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '149', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '145', type: 'ingredient', quantity: 0.03, uom: 'ml' },
            { id: '122', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '35', type: 'ingredient', quantity: 1000, uom: 'ml' }
        ]
    },
    {
        id: '20', name: 'Lyonnaise Potato', description: 'Potatoes cooked with onions.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '290', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: '48', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: '21', name: 'Grilled Potato Bake', description: 'A creamy potato bake.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '227', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: '150', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '48', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 0.2, uom: 'ml' }, { id: '308', type: 'ingredient', quantity: 50, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '298', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '43', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '22', name: 'Potato Baskets', description: 'Crispy potato baskets.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '309', type: 'ingredient', quantity: 0.75, uom: 'ml' }, { id: '300', type: 'ingredient', quantity: 0.03, uom: 'ml' }, { id: '151', type: 'ingredient', quantity: 0.07, uom: 'ml' },
            { id: '48', type: 'ingredient', quantity: 0.9, uom: 'g' }, { id: '25', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '305', type: 'ingredient', quantity: 0.02, uom: 'g' }
        ]
    },
    {
        id: '23', name: 'Warm Tofu And Asparagus Salad', description: 'A healthy and flavorful salad.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '145', type: 'ingredient', quantity: 0.02, uom: 'ml' }, { id: '242', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '92', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '155', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '153', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '227', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '154', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: '152', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '243', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '228', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '241', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: '24', name: 'Soya Chilli Con Carne', description: 'A vegetarian take on a classic.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '16', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '158', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '296', type: 'ingredient', quantity: 0.5, uom: 'ml' },
            { id: '159', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '309', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: '227', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '156', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '244', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '157', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '295', type: 'ingredient', quantity: 0.4, uom: 'g' }
        ]
    },
    {
        id: '25', name: 'Vegetable Moulds (Mousse)', description: 'A light and airy vegetable mousse.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '245', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: '304', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: '299', type: 'ingredient', quantity: 4, uom: 'each' }
        ]
    },
    {
        id: '26', name: 'Grilled Polenta', description: 'A simple and delicious side dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '145', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: '160', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '298', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '308', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '133', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '327', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '161', type: 'ingredient', quantity: 0.375, uom: 'g' }
        ]
    },
    {
        id: '27', name: 'Gnocchi', description: 'Soft potato dumplings.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '34', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '247', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: '48', type: 'ingredient', quantity: 0.3, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: '6', type: 'ingredient', quantity: 0.025, uom: 'g' }
        ]
    },
    {
        id: '28', name: 'Ravioli With Fish And Mushroom Filling', description: 'A delicate and flavorful pasta dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '267', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: '44', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: '307', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '122', type: 'ingredient', quantity: 0.3, uom: 'g' }, { id: '145', type: 'ingredient', quantity: 0.035, uom: 'ml' }, { id: '162', type: 'ingredient', quantity: 0.06, uom: 'ml' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '25', type: 'ingredient', quantity: 150, uom: 'g' }, { id: '248', type: 'ingredient', quantity: 0.2, uom: 'g' }
        ]
    },
    {
        id: '29', name: 'Cannelloni Stuffed With Mince, Spinach And Herbs', description: 'A hearty baked pasta dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '307', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: '249', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '267', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '4', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '287', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '250', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '164', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '308', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '165', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '310', type: 'ingredient', quantity: 0.02, uom: 'g' }
        ]
    },
    {
        id: '30', name: 'Rice Noodle Salad With Duck, Orange, And Thai Coconut Dressing', description: 'A vibrant and refreshing salad.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '309', type: 'ingredient', quantity: 0.03, uom: 'ml' }, { id: '229', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: '251', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '57', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: '297', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: '252', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '239', type: 'ingredient', quantity: 0.02, uom: 'ml' }, { id: '253', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: '290', type: 'ingredient', quantity: 0.15, uom: 'g' }
        ]
    },
    {
        id: '31', name: 'Thai Coconut Dressing', description: 'A creamy and tangy dressing.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '57', type: 'ingredient', quantity: 0.025, uom: 'ml' }, { id: '167', type: 'ingredient', quantity: 0.06, uom: 'ml' },
            { id: '166', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: '312', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '254', type: 'ingredient', quantity: 0.125, uom: 'ml' },
            { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '32', name: 'Pumpkin Tortellini With Brown Butter Balsamic Vinegar', description: 'A delicious autumn pasta dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '255', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '168', type: 'ingredient', quantity: 0.025, uom: 'ml' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '145', type: 'ingredient', quantity: 0.012, uom: 'ml' }, { id: '145', type: 'ingredient', quantity: 0.035, uom: 'ml' }, { id: '169', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: '34', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '246', type: 'ingredient', quantity: 0.015, uom: 'g' },
            { id: '256', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '107', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '6', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '39', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '33', name: 'Oatmeal Cookies', description: 'Classic chewy oatmeal cookies.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '170', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '173', type: 'ingredient', quantity: 0.06, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.001, uom: 'g' }, { id: '8', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '301', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: '6', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.185, uom: 'g' }, { id: '171', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: '172', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '174', type: 'ingredient', quantity: 0.03, uom: 'ml' }
        ]
    },
    {
        id: '34', name: 'Corn Bread', description: 'A moist and delicious cornbread.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 2, uom: 'each' }, { id: '176', type: 'ingredient', quantity: 0.34, uom: 'g' }, { id: '257', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '130', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: '15', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.18, uom: 'g' },
            { id: '6', type: 'ingredient', quantity: 0.155, uom: 'g' }, { id: '161', type: 'ingredient', quantity: 0.09, uom: 'g' }
        ]
    },
    {
        id: '35', name: 'Chateaubriand', description: 'A classic and elegant beef dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '73', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '60', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: '231', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '309', type: 'ingredient', quantity: 0.04, uom: 'ml' }
        ]
    },
    {
        id: '36', name: 'Stuffed Roast Leg Of Lamb (Jus Rôti)', description: 'A succulent and flavorful roast lamb.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '179', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '304', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '88', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: '97', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '35', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '298', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: '290', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '258', type: 'ingredient', quantity: 2200, uom: 'g' },
            { id: '309', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: '256', type: 'ingredient', quantity: 0.28, uom: 'g' }, { id: '327', type: 'ingredient', quantity: 0.015, uom: 'g' },
            { id: '49', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '65', type: 'ingredient', quantity: 0.17, uom: 'g' }
        ]
    },
    {
        id: '37', name: 'Yorkshire Pudding', description: 'A classic British side dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '130', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: '299', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '309', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: '122', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '38', name: 'Fillet De Pork Au Paprika', description: 'A creamy and flavorful pork dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '177', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '25', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '259', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '228', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: '292', type: 'ingredient', quantity: 0.012, uom: 'ml' },
            { id: '110', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: '169', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: '39', name: 'Chicken Kiev', description: 'A classic breaded chicken dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '260', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '122', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '249', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '293', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '299', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '6', type: 'ingredient', quantity: 0.045, uom: 'g' }
        ]
    },
    {
        id: '40', name: 'Roast Turkey With Stuffing', description: 'A festive and flavorful roast turkey.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '310', type: 'ingredient', quantity: 0.04, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.04, uom: 'g' },
            { id: '262', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '181', type: 'ingredient', quantity: 5000, uom: 'g' },
            { id: '264', type: 'ingredient', quantity: 0.6, uom: 'g' },
            { id: '263', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: '290', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '261', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '327', type: 'ingredient', quantity: 0.015, uom: 'g' },
            { id: '309', type: 'ingredient', quantity: 0.3, uom: 'ml' },
            { id: '6', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: '35', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: '312', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '249', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '180', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '44', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '40', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: '260', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '130', type: 'ingredient', quantity: 0.375, uom: 'ml' }
        ]
    },
    {
        id: '41', name: 'Smoked Beef Carpaccio', description: 'A delicate and flavorful appetizer.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '21', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '265', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '182', type: 'ingredient', quantity: 0.75, uom: 'g' },
            { id: '308', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '145', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: '297', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '312', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '73', type: 'ingredient', quantity: 500, uom: 'g' }, { id: '168', type: 'ingredient', quantity: 0.015, uom: 'ml' },
            { id: '183', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '170', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: '42', name: 'Venison Potjie', description: 'A hearty and flavorful stew.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '15', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '57', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: '184', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: '76', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '75', type: 'ingredient', quantity: 0.04, uom: 'ml' }, { id: '301', type: 'ingredient', quantity: 0.03, uom: 'g' },
            { id: '309', type: 'ingredient', quantity: 0.04, uom: 'ml' }, { id: '50', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '310', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: '266', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '43', name: 'Rognons Sautés Turbigo', description: 'A classic French kidney dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '185', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '262', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '25', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '163', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: '44', name: 'Coeurs D’Agneau Braisés', description: 'A hearty and flavorful lamb heart dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '310', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '21', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '163', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '35', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '159', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: '186', type: 'ingredient', quantity: 4, uom: 'each' }, { id: '249', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '290', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '327', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '25', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '44', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '304', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: '45', name: 'Bisqué', description: 'A creamy shellfish soup.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '187', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '60', type: 'ingredient', quantity: 0.05, uom: 'ml' },
            { id: '44', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.12, uom: 'g' }, { id: '62', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '159', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: '188', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: '227', type: 'ingredient', quantity: 0.03, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: '122', type: 'ingredient', quantity: 0.06, uom: 'g' }
        ]
    },
    {
        id: '46', name: 'Grilled Round Fish', description: 'A simple and healthy grilled fish dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '130', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: '257', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '145', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: '122', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '289', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: '47', name: 'Fish Brochettes', description: 'Flavorful fish skewers.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '270', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '25', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '145', type: 'ingredient', quantity: 0.1, uom: 'ml' },
            { id: '44', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '269', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: '145', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '228', type: 'ingredient', quantity: 0.05, uom: 'ml' },
            { id: '189', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: '48', name: 'Homard Au Langouste Thermidor', description: 'A classic and elegant lobster dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '271', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '191', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '6', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '192', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: '307', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '308', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: '190', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '130', type: 'ingredient', quantity: 0.2, uom: 'ml' }
        ]
    },
    {
        id: '49', name: 'Brochettes De Crevettes', description: 'Flavorful prawn skewers.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '228', type: 'ingredient', quantity: 0.1, uom: 'ml' }, { id: '12', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '207', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: '122', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '108', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '145', type: 'ingredient', quantity: 0.025, uom: 'ml' },
            { id: '59', type: 'ingredient', quantity: 12, uom: 'each' }, { id: '206', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '205', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '171', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '227', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: '30', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: '159', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '309', type: 'ingredient', quantity: 0.01, uom: 'ml' }, { id: '204', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '290', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '50', name: 'Paella', description: 'A classic Spanish rice dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '313', type: 'ingredient', quantity: 0.26, uom: 'g' }, { id: '273', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '272', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '193', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: '59', type: 'ingredient', quantity: 0.6, uom: 'g' },
            { id: '159', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '290', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '245', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '50', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '274', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '227', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: '145', type: 'ingredient', quantity: 0.06, uom: 'ml' }
        ]
    },
    {
        id: '51', name: 'Chasseur Sauce', description: 'A classic French brown sauce.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '194', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: '44', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '315', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '163', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '195', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '192', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '6', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '227', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: '25', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: '52', name: 'Brown Stock', description: 'A rich, dark stock.', category: findRecipeCategory('Stocks, Sauces, And Soups'), courseIds: ['2'],
        ingredients: [
            { id: '187', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: '117', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '276', type: 'ingredient', quantity: 1000, uom: 'g' }
        ]
    },
    {
        id: '52b', name: 'Béarnaise Sauce', description: 'A classic French sauce.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 3, uom: 'each' }, { id: '195', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '192', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '117', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '196', type: 'ingredient', quantity: 0.05, uom: 'ml' }
        ]
    },
    {
        id: '53', name: 'Blonde Stock', description: 'A light-colored stock.', category: findRecipeCategory('Stocks, Sauces, And Soups'), courseIds: ['2'],
        ingredients: [
            { id: '117', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '187', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: '275', type: 'ingredient', quantity: 1000, uom: 'g' }
        ]
    },
    {
        id: '54', name: 'Gravel And Dust (Dessert)', description: 'A sweet and crunchy topping.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '312', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: '55', name: 'Gravel And Dust (Savoury)', description: 'A savory and crunchy topping.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '15', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: '16', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: '56', name: 'Scotch Eggs', description: 'A classic British picnic food.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '199', type: 'ingredient', quantity: 0.01, uom: 'ml' }, { id: '5', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '54', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '4', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 4, uom: 'each' }, { id: '34', type: 'ingredient', quantity: 0.005, uom: 'g' }
        ]
    },
    {
        id: '57', name: 'Choux Paste', description: 'A light pastry dough.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '122', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '200', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '299', type: 'ingredient', quantity: 4, uom: 'each' }, { id: '6', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 0.5, uom: 'ml' }
        ]
    },
    {
        id: '58', name: 'Cheese Straw', description: 'A savory and cheesy snack.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '308', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '62', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: '307', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '299', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '327', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: '122', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '30', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '228', type: 'ingredient', quantity: 0.015, uom: 'ml' }
        ]
    },
    {
        id: '59', name: 'Shortbread Dough', description: 'A classic buttery dough.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '122', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '39', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: '6', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '60', name: 'Piped Biscuits', description: 'Delicate and decorative biscuits.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '39', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '320', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: '201', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '237', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '143', type: 'ingredient', quantity: 0.015, uom: 'ml' }
        ]
    },
    {
        id: '61', name: 'Brandy Snaps', description: 'A classic crunchy biscuit.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '39', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '202', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '107', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: '321', type: 'ingredient', quantity: 0.125, uom: 'ml' }
        ]
    },
    {
        id: '62', name: 'Ginger Biscuits', description: 'A classic spiced biscuit.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '170', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '312', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: '148', type: 'ingredient', quantity: 0.45, uom: 'ml' }, { id: '130', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: '6', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 1000, uom: 'g' }, { id: '203', type: 'ingredient', quantity: 0.02, uom: 'g' }
        ]
    },
    {
        id: '63', name: 'Beef Samoosas', description: 'A savory and spicy pastry.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '280', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '4', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: '6', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '227', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '290', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '54', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '244', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: '309', type: 'ingredient', quantity: 0.75, uom: 'ml' }, { id: '309', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: '279', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '205', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: '64', name: 'Gauteau St Honorè', description: 'A classic French dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '122', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '130', type: 'ingredient', quantity: 0.375, uom: 'ml' },
            { id: '39', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '228', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: '312', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '143', type: 'ingredient', quantity: 0.01, uom: 'ml' }, { id: '122', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: '281', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 8, uom: 'each' },
            { id: '299', type: 'ingredient', quantity: 4, uom: 'each' }, { id: '6', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '208', type: 'ingredient', quantity: 2, uom: 'each' }
        ]
    },
    {
        id: '65', name: 'St Honorê Cream Fresh', description: 'A classic French pastry cream.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '130', type: 'ingredient', quantity: 0.375, uom: 'ml' }, { id: '122', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 8, uom: 'each' },
            { id: '208', type: 'ingredient', quantity: 2, uom: 'each' }, { id: '312', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: '143', type: 'ingredient', quantity: 0.01, uom: 'ml' }
        ]
    },
    {
        id: '66', name: 'Chocolate Espresso And Hazelnut Roulade', description: 'A rich and decadent roulade.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '238', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: '39', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 7, uom: 'each' },
            { id: '300', type: 'ingredient', quantity: 0.375, uom: 'ml' }, { id: '283', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '103', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: '282', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '257', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: '96', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: '67', name: 'Decorated Rich Fruit Cake', description: 'A classic fruit cake.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '284', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '21', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '107', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '210', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '201', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: '212', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '108', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '138', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '299', type: 'ingredient', quantity: 4, uom: 'each' }, { id: '122', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: '211', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: '39', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '281', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: '34', type: 'ingredient', quantity: 0.005, uom: 'g' }
        ]
    },
    {
        id: '68', name: 'Almod Paste', description: 'A sweet and nutty paste.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 3, uom: 'each' }, { id: '39', type: 'ingredient', quantity: 1000, uom: 'g' }, { id: '201', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: '278', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: '69', name: 'Royal Icing', description: 'A hard white icing.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 2, uom: 'each' }, { id: '210', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '96', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: '228', type: 'ingredient', quantity: 0.015, uom: 'ml' }
        ]
    },
    {
        id: '70', name: 'Malay Roti', description: 'A flaky and buttery flatbread.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '215', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: '309', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: '257', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '122', type: 'ingredient', quantity: 0.75, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.075, uom: 'g' }
        ]
    },
    {
        id: '71', name: 'Wraps', description: 'A simple and versatile flatbread.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '122', type: 'ingredient', quantity: 0.8, uom: 'g' }, { id: '257', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '15', type: 'ingredient', quantity: 0.005, uom: 'g' }
        ]
    },
    {
        id: '72', name: 'Tacos', description: 'A classic Mexican dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 1, uom: 'each' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: '175', type: 'ingredient', quantity: 0.125, uom: 'g' }
        ]
    },
    {
        id: '73', name: 'Lemon Meringue', description: 'A classic sweet and tangy pie.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '96', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 3, uom: 'each' }, { id: '116', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: '228', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: '39', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: '216', type: 'ingredient', quantity: 0.397, uom: 'g' },
            { id: '299', type: 'ingredient', quantity: 3, uom: 'each' }
        ]
    },
    {
        id: '74', name: 'Chicken Pie', description: 'A hearty and comforting pie.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '40', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '25', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: '327', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '130', type: 'ingredient', quantity: 0.2, uom: 'ml' },
            { id: '309', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: '290', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '228', type: 'ingredient', quantity: 0.015, uom: 'ml' },
            { id: '6', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: '50', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.03, uom: 'g' },
            { id: '294', type: 'ingredient', quantity: 1400, uom: 'g' }
        ]
    },
    {
        id: '75', name: 'Braised Pork Pie', description: 'A classic British pork pie.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '310', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '268', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '177', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: '212', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '208', type: 'ingredient', quantity: 2, uom: 'each' }, { id: '5', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: '285', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '40', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '130', type: 'ingredient', quantity: 0.1, uom: 'ml' },
            { id: '35', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '122', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: '76', name: 'Fruit Mince Pie', description: 'A classic Christmas treat.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '312', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '284', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '12', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '138', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '218', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '252', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '217', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '219', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: '212', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: '116', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '60', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: '108', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: '77', name: 'Macaroons', description: 'A classic French confection.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 6, uom: 'each' }, { id: '96', type: 'ingredient', quantity: 0.24, uom: 'g' }, { id: '96', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: '39', type: 'ingredient', quantity: 0.08, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: '201', type: 'ingredient', quantity: 0.18, uom: 'g' }
        ]
    },
    {
        id: '78', name: 'Orange And Chocolate Soufflè', description: 'A light and airy dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '288', type: 'ingredient', quantity: 0.12, uom: 'g' }, { id: '103', type: 'ingredient', quantity: 0.085, uom: 'g' }, { id: '208', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: '300', type: 'ingredient', quantity: 0.3, uom: 'ml' }, { id: '39', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: '309', type: 'ingredient', quantity: 0.01, uom: 'ml' },
            { id: '312', type: 'ingredient', quantity: 0.085, uom: 'g' }, { id: '252', type: 'ingredient', quantity: 0.17, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 3, uom: 'each' },
            { id: '130', type: 'ingredient', quantity: 0.44, uom: 'ml' }
        ]
    },
    {
        id: '79', name: 'Strawberry Cheese Cake', description: 'A classic no-bake cheesecake.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '143', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: '96', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: '220', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: '13', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: '96', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: '221', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: '222', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 0.3, uom: 'ml' }
        ]
    },
    {
        id: '80', name: 'Baked Alaska', description: 'A classic dessert of ice cream and cake topped with browned meringue.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '223', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: '130', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: '143', type: 'ingredient', quantity: 0.015, uom: 'ml' },
            { id: '39', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '6', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: '39', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 8, uom: 'each' }, { id: '39', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '300', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: '122', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 3, uom: 'each' },
            { id: '224', type: 'ingredient', quantity: 0.06, uom: 'ml' }
        ]
    },
    {
        id: '81', name: 'Pavlova', description: 'A meringue dessert with a crisp crust and soft, light inside.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '299', type: 'ingredient', quantity: 4, uom: 'each' }, { id: '39', type: 'ingredient', quantity: 0.225, uom: 'g' }, { id: '143', type: 'ingredient', quantity: 0.005, uom: 'ml' },
            { id: '15', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: '228', type: 'ingredient', quantity: 0.005, uom: 'ml' }, { id: '225', type: 'ingredient', quantity: 0.45, uom: 'g' },
            { id: '266', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: '300', type: 'ingredient', quantity: 0.29, uom: 'ml' }
        ]
    },
    {
        id: '82', name: 'Baileys Ice Cream Fresh', description: 'A creamy and boozy ice cream.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '143', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: '299', type: 'ingredient', quantity: 6, uom: 'each' }, { id: '39', type: 'ingredient', quantity: 0.125, uom: 'g' },
            { id: '223', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: '300', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: '130', type: 'ingredient', quantity: 0.5, uom: 'ml' }
        ]
    },
    {
        id: '83', name: 'Chocolate Mouse', description: 'A light and airy chocolate dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '300', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: '27', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: '60', type: 'ingredient', quantity: 0.01, uom: 'ml' },
            { id: '299', type: 'ingredient', quantity: 3, uom: 'each' }
        ]
    },
    {
        id: '84', name: 'Cold Lemon Soufflé', description: 'A light and refreshing dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: '300', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: '208', type: 'ingredient', quantity: 3, uom: 'each' }, { id: '39', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: '21', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: '299', type: 'ingredient', quantity: 5, uom: 'each' }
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

export const allIngredientCategories: IngredientCategory[] = [
    {id: '1', name: 'BREAKFAST EGG'},
    {id: '2', name: 'BREAKFAST PROTEIN RICH FOOD'},
    {id: '3', name: 'LUNCH PROTEIN RICH FOOD'},
    {id: '4', name: 'SUPPER PROTEIN RICH FOOD'},
    {id: '5', name: 'BREAD AND ROLLS'},
    {id: '6', name: 'RUSKS and BISCUITS'},
    {id: '7', name: 'MILK PRODUCTS'},
    {id: '8', name: 'DAIRY PRODUCTS'},
    {id: '9', name: 'FATS'},
    {id: '10', name: 'SUGAR'},
    {id: '11', name: 'PORRIDGES'},
    {id: '12', name: 'CEREALS'},
    {id: '13', name: 'STARCH'},
    {id: '14', name: 'VEGETABLES FRESH, FROZEN, PRE-PREPARED'},
    {id: '15', name: 'FRESH FRUIT IN SEASON'},
    {id: '16', name: 'JAMS and SPREADS'},
    {id: '17', name: 'BEVERAGES'},
    {id: '18', name: 'FRUIT JUICE'},
    {id: '19', name: 'DINNING / KITCHEN COMMODITIES'},
    {id: '20', name: 'GENERAL ITEMS'},
    {id: '21', name: 'HERBS AND SPICES'},
    {id: '22', name: 'JELLY POWDERS AND DESSERTS'},
    {id: '23', name: 'SOUP POWDER'},
    {id: '24', name: 'SACHET/PORTIONS FOR TAKE-AWAY MEALS'},
    {id: '25', name: 'DESSERT SAUCES'},
];

export const allCourses: Course[] = [
    { id: '1', name: 'Culinary Arts Basics', programManagerId: '9', facilitatorIds: ['4', '5'] },
    { id: '2', name: 'Chef Course', programManagerId: '10', facilitatorIds: ['6', '7'] },
    { id: '3', name: 'International Cuisine', programManagerId: '11', facilitatorIds: ['8', '4'] },
    { id: '4', name: 'Farm to Table', programManagerId: '12', facilitatorIds: ['5', '6'] },
    { id: '5', name: 'Molecular Gastronomy', programManagerId: '13', facilitatorIds: ['7', '8'] },
    { id: '6', name: 'Sourdough Baking', programManagerId: '14', facilitatorIds: ['4', '6'] },
];





    