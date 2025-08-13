
import type { Recipe, StockItem, Personnel, UnitOfMeasure, IngredientCategory, Course, RecipeCategory, PersonnelRole, Rank, IngredientAdmin, ScheduledRecipe } from './types';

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
    { id: 'C1', name: 'Eggs' },
    { id: 'C2', name: 'Meat' },
    { id: 'C3', name: 'BREAD AND ROLLS' },
    { id: 'C4', name: 'RUSKS and BISCUITS' },
    { id: 'C5', name: 'MILK PRODUCTS' },
    { id: 'C6', name: 'DAIRY PRODUCTS' },
    { id: 'C7', name: 'FATS' },
    { id: 'C8', name: 'SUGAR' },
    { id: 'C9', name: 'PORRIDGES' },
    { id: 'C10', name: 'CEREALS' },
    { id: 'C11', name: 'STARCH' },
    { id: 'C12', name: 'VEGETABLES FRESH, FROZEN, PRE-PREPARED' },
    { id: 'C13', name: 'FRESH FRUIT IN SEASON' },
    { id: 'C14', name: 'JAMS and SPREADS' },
    { id: 'C15', name: 'BEVERAGES' },
    { id: 'C16', name: 'FRUIT JUICE' },
    { id: 'C17', name: 'General Commodities' },
    { id: 'C18', name: 'HERBS AND SPICES' },
    { id: 'C19', name: 'JELLY POWDERS AND DESSERTS' },
    { id: 'C20', name: 'SOUP POWDER' },
    { id: 'C21', name: 'SACHET/PORTIONS FOR TAKE-AWAY MEALS' },
    { id: 'C22', name: 'DESSERT SAUCES' }
];

export const allIngredients: IngredientAdmin[] = [
    { id: 'I1', name: 'Eggs Large Fresh', categoryId: 'C1' },
    { id: 'I2', name: 'Bacon Sliced Shoulder', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I3', name: 'Beef Ground Mince', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I4', name: 'Boerewors', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I5', name: 'Mutton Sausage', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I6', name: 'Chicken Liver', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I7', name: 'Vienna Smoked', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I8', name: 'Fish Fingers Frozen', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I9', name: 'Canned Pilchards', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I10', name: 'Canned Beans In Tomato Sauce', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I11', name: 'Vegetarian Burgers', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I12', name: 'Vegetarian Sausages', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I13', name: 'Bacon Sliced Middle', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I14', name: 'Bacon Sliced Streaky', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I15', name: 'Chicken Bacon', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I16', name: 'Chicken Nuggets', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I17', name: 'Chicken Russian', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I18', name: 'Chicken Vienna', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I19', name: 'Chicken Wors', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I20', name: 'Fish Cakes', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I21', name: 'Sausage Country Style', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I22', name: 'Sausage Russian', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I23', name: 'Fish Cakes Frozen', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I24', name: 'Fish Snoek Mildly Cured', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I25', name: 'Fish Hake Fillets', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I26', name: 'Canned Tuna Solid in Brine', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I27', name: 'Chicken Snitzel 125G', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I28', name: 'Chicken Breasts Fillet', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I29', name: 'Chicken Thighs Portions', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I30', name: 'Chicken Cubed', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I31', name: 'Chicken Patties', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I32', name: 'Chicken Sausage', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I33', name: 'Chicken Steaklets 120G', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I34', name: 'Chicken Feet', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I35', name: 'Pie Cheese and Mushroom Frozen (200g)', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I36', name: 'Pie Chicken and Mushroom Frozen (200g)', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I37', name: 'Beef Steak Tenderised Steak portions (Topside)', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I38', name: 'Patties Ground Beef Mince', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I39', name: 'Sausages Vienna Smoked Chilled', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I40', name: 'Pie Beef and Onion Frozen (200g)', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I41', name: 'Pie Pepper Steak Frozen (200g)', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I42', name: 'Sausages Country Style', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I43', name: 'Pepper Loaf Chilled', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I44', name: 'Polony French Chilled', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I45', name: 'Ham Cooked Chilled', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I46', name: 'Chicken Loaf Chilled', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I47', name: 'Burgers Frozen (VEG)', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I48', name: 'Sausages Frozen (VEG)', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I49', name: 'Beef Stir-fry', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I50', name: 'Beef Snitzel', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I51', name: 'Chicken Mince', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I52', name: 'Fish Tuna Steaks', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I53', name: 'Loaf Salami Chilled', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I54', name: 'Pork Neck Steak', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I55', name: 'Braai packs (3 meats 550g)', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I56', name: 'Hake Fillets Frozen', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I57', name: 'Chicken Breast Fillets', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I58', name: 'Chicken Leg Quarters (175g)', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I59', name: 'Mutton Shoulder Chops', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I60', name: 'Mutton Stewing with bone', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I61', name: 'Mutton Stewing without bone', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I62', name: 'Mutton Leg', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I63', name: 'Pork Loin Chops', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I64', name: 'Pork Leg', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I65', name: 'Beef Topside', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I66', name: 'Beef Rump Steak', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I67', name: 'Beef Scotch Fillet Steak', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I68', name: 'Beef Sirloin', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I69', name: 'Beef Chuck', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I70', name: 'Beef Diced', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I71', name: 'Beef Mogodu', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I72', name: 'Mutton Mogodu', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I73', name: 'Beef Liver', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I74', name: 'Beef Brisket', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I75', name: 'Beef Club Steak', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I76', name: 'Beef Oxtail', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I77', name: 'Beef Silverside', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I78', name: 'Beef Thick Flank', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I79', name: 'Chicken Breast Portions', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I80', name: 'Chicken Steaklets 100G', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I81', name: 'Chicken Whole Baby', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I82', name: 'Mutton Loin Chops', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I83', name: 'Mutton Ribs', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I84', name: 'Pork Ribs', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I85', name: 'Eisbein', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I86', name: 'Sausage Russian Chicken', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I87', name: 'Bread White', categoryId: 'C3' },
    { id: 'I88', name: 'Bread Brown', categoryId: 'C3' },
    { id: 'I89', name: 'Bread Whole Wheat', categoryId: 'C3' },
    { id: 'I90', name: 'Bread Crusted Wheat', categoryId: 'C3' },
    { id: 'I91', name: 'Bread Seed Loaf', categoryId: 'C3' },
    { id: 'I92', name: 'Bread Brown Low GI', categoryId: 'C3' },
    { id: 'I93', name: 'Rolls Bread Whole Wheat Fresh (65g)', categoryId: 'C3' },
    { id: 'I94', name: 'Buns Bread Whole Wheat Fresh (65g)', categoryId: 'C3' },
    { id: 'I95', name: 'Rolls Bread White Fresh (65g)', categoryId: 'C3' },
    { id: 'I96', name: 'Buns Bread White Fresh (65g)', categoryId: 'C3' },
    { id: 'I97', name: 'Pita (65g)', categoryId: 'C3' },
    { id: 'I98', name: 'Wrap Tortilla Brown (70g)', categoryId: 'C3' },
    { id: 'I99', name: 'Muffin Bran (75g)', categoryId: 'C3' },
    { id: 'I100', name: 'Buns Bread White Fresh Cheese', categoryId: 'C3' },
    { id: 'I101', name: 'Buns Bread Fresh Garlic', categoryId: 'C3' },
    { id: 'I102', name: 'Rusks Buttermilk', categoryId: 'C4' },
    { id: 'I103', name: 'Marie Biscuit', categoryId: 'C4' },
    { id: 'I104', name: 'Tennis Biscuit', categoryId: 'C4' },
    { id: 'I105', name: 'Lemon Creams', categoryId: 'C4' },
    { id: 'I106', name: 'Assorted Biscuits', categoryId: 'C4' },
    { id: 'I107', name: 'Ginger Nut Biscuits', categoryId: 'C4' },
    { id: 'I108', name: 'Crackers Wheat (PROVITA)', categoryId: 'C4' },
    { id: 'I109', name: 'Crackers Cream', categoryId: 'C4' },
    { id: 'I110', name: 'Romany Creams', categoryId: 'C4' },
    { id: 'I111', name: 'Milk Fresh', categoryId: 'C5' },
    { id: 'I112', name: 'Milk Fresh Cartons', categoryId: 'C5' },
    { id: 'I113', name: 'Milk Fresh Plastic Bottles', categoryId: 'C5' },
    { id: 'I114', name: 'Milk Fresh Low Fat', categoryId: 'C5' },
    { id: 'I115', name: 'Milk Skim', categoryId: 'C5' },
    { id: 'I116', name: 'Milk Long Life', categoryId: 'C5' },
    { id: 'I117', name: 'Maas', categoryId: 'C5' },
    { id: 'I118', name: 'Cheese Cheddar', categoryId: 'C6' },
    { id: 'I119', name: 'Cheese Gouda', categoryId: 'C6' },
    { id: 'I120', name: 'Cheese Mozzarella', categoryId: 'C6' },
    { id: 'I121', name: 'Cheese Feta', categoryId: 'C6' },
    { id: 'I122', name: 'Evaporated Milk', categoryId: 'C6' },
    { id: 'I123', name: 'Ice Cream', categoryId: 'C6' },
    { id: 'I124', name: 'Yoghurt Assorted Low Fat', categoryId: 'C6' },
    { id: 'I125', name: 'Yoghurt Plain Low Fat', categoryId: 'C6' },
    { id: 'I126', name: 'Yoghurt Full Cream (VEG)', categoryId: 'C6' },
    { id: 'I127', name: 'Yoghurt Bulgarian (VEG)', categoryId: 'C6' },
    { id: 'I128', name: 'Yoghurt Low Fat Flavoured (VEG)', categoryId: 'C6' },
    { id: 'I129', name: 'Cheese Tussers', categoryId: 'C6' },
    { id: 'I130', name: 'Condensed Milk', categoryId: 'C6' },
    { id: 'I131', name: 'Yoghurt Apricot', categoryId: 'C6' },
    { id: 'I132', name: 'Yoghurt Assorted', categoryId: 'C6' },
    { id: 'I133', name: 'Yoghurt Cape Fruit', categoryId: 'C6' },
    { id: 'I134', name: 'Yoghurt Chocolate', categoryId: 'C6' },
    { id: 'I135', name: 'Yoghurt Custard', categoryId: 'C6' },
    { id: 'I136', name: 'Yoghurt Granadilla', categoryId: 'C6' },
    { id: 'I137', name: 'Yoghurt Mixed Fruit', categoryId: 'C6' },
    { id: 'I138', name: 'Yoghurt Plain', categoryId: 'C6' },
    { id: 'I139', name: 'Yoghurt Stewed Fruit', categoryId: 'C6' },
    { id: 'I140', name: 'Yoghurt Strawberry', categoryId: 'C6' },
    { id: 'I141', name: 'Yoghurt Vanilla', categoryId: 'C6' },
    { id: 'I142', name: 'Margarine Soft Tub', categoryId: 'C7' },
    { id: 'I143', name: 'Butter', categoryId: 'C7' },
    { id: 'I144', name: 'Cream Long Life', categoryId: 'C7' },
    { id: 'I145', name: 'Sugar White', categoryId: 'C8' },
    { id: 'I146', name: 'Sugar Brown', categoryId: 'C8' },
    { id: 'I147', name: 'Rolled Oats', categoryId: 'C9' },
    { id: 'I148', name: 'Corn Meal (Mealie Meal)', categoryId: 'C9' },
    { id: 'I149', name: 'Maltabella', categoryId: 'C9' },
    { id: 'I150', name: 'Cereal Premixed High Energy', categoryId: 'C10' },
    { id: 'I151', name: 'Cereal Corn Flakes', categoryId: 'C10' },
    { id: 'I152', name: 'Cereal Bran Flakes', categoryId: 'C10' },
    { id: 'I153', name: 'Cereal Whole Grain Cubes', categoryId: 'C10' },
    { id: 'I154', name: 'Cereal Puffed Rice', categoryId: 'C10' },
    { id: 'I155', name: 'Cereal Muesli Plain', categoryId: 'C10' },
    { id: 'I156', name: 'Cereal Coco Pops', categoryId: 'C10' },
    { id: 'I157', name: 'Potatoes Fresh', categoryId: 'C11' },
    { id: 'I158', name: 'Potato Fresh Pre-Prepared', categoryId: 'C11' },
    { id: 'I159', name: 'Potato Chips Frozen Oven Bake', categoryId: 'C11' },
    { id: 'I160', name: 'Potato Powder Instant', categoryId: 'C11' },
    { id: 'I161', name: 'Sweet Potato Fresh', categoryId: 'C11' },
    { id: 'I162', name: 'Sweet Potato Fresh Pre-prepared', categoryId: 'C11' },
    { id: 'I163', name: 'Sweet Potato Fresh Frozen', categoryId: 'C11' },
    { id: 'I164', name: 'Corn Cut Frozen', categoryId: 'C11' },
    { id: 'I165', name: 'Corn Meal (Mielie Meal)', categoryId: 'C11' },
    { id: 'I166', name: 'Rice Parboiled White', categoryId: 'C11' },
    { id: 'I167', name: 'Rice Brown', categoryId: 'C11' },
    { id: 'I168', name: 'Macaroni', categoryId: 'C11' },
    { id: 'I169', name: 'Spaghetti', categoryId: 'C11' },
    { id: 'I170', name: 'Macaroni Wholewheat', categoryId: 'C11' },
    { id: 'I171', name: 'Noodle Shells Small', categoryId: 'C11' },
    { id: 'I172', name: 'Lasagne Sheets (with egg)', categoryId: 'C11' },
    { id: 'I173', name: 'Samp', categoryId: 'C11' },
    { id: 'I174', name: 'Sorghum Pure Grain (Mabele a\'Tieng)', categoryId: 'C11' },
    { id: 'I175', name: 'Noodles Ribbon', categoryId: 'C11' },
    { id: 'I176', name: 'Potato Chips Frozen 10mm', categoryId: 'C11' },
    { id: 'I177', name: 'Potatoes Fresh Baby', categoryId: 'C11' },
    { id: 'I178', name: 'Vetkoek Plain Medium', categoryId: 'C11' },
    { id: 'I179', name: 'Wraps Plain Medium', categoryId: 'C11' },
    { id: 'I180', name: 'Baby Marrow Fresh', categoryId: 'C12' },
    { id: 'I181', name: 'Beans Green Frozen', categoryId: 'C12' },
    { id: 'I182', name: 'Beetroot Fresh', categoryId: 'C12' },
    { id: 'I183', name: 'Broccoli Frozen', categoryId: 'C12' },
    { id: 'I184', name: 'Broccoli Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I185', name: 'Butternut Fresh', categoryId: 'C12' },
    { id: 'I186', name: 'Butternut Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I187', name: 'Cauliflower Frozen', categoryId: 'C12' },
    { id: 'I188', name: 'Cauliflower Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I189', name: 'Cabbage Fresh', categoryId: 'C12' },
    { id: 'I190', name: 'Cabbage Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I191', name: 'Cabbage Red Fresh', categoryId: 'C12' },
    { id: 'I192', name: 'Cabbage Red Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I193', name: 'Carrots Fresh', categoryId: 'C12' },
    { id: 'I194', name: 'Carrots Frozen', categoryId: 'C12' },
    { id: 'I195', name: 'Carrots Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I196', name: 'Country Mix Frozen', categoryId: 'C12' },
    { id: 'I197', name: 'Cucumber Fresh', categoryId: 'C12' },
    { id: 'I198', name: 'Gem Squash Fresh', categoryId: 'C12' },
    { id: 'I199', name: 'Gem Squash Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I200', name: 'Lettuce Fresh', categoryId: 'C12' },
    { id: 'I201', name: 'Mushrooms Button Fresh', categoryId: 'C12' },
    { id: 'I202', name: 'Onions Fresh', categoryId: 'C12' },
    { id: 'I203', name: 'Peas Green Frozen', categoryId: 'C12' },
    { id: 'I204', name: 'Peas & Baby Carrot Mix Frozen', categoryId: 'C12' },
    { id: 'I205', name: 'Peppers Green Fresh', categoryId: 'C12' },
    { id: 'I206', name: 'Peppers Red Fresh', categoryId: 'C12' },
    { id: 'I207', name: 'Peppers Yellow Fresh', categoryId: 'C12' },
    { id: 'I208', name: 'Pumpkin Fresh', categoryId: 'C12' },
    { id: 'I209', name: 'Pumpkin Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I210', name: 'Spinach Fresh', categoryId: 'C12' },
    { id: 'I211', name: 'Spinach Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I212', name: 'Spinach Frozen', categoryId: 'C12' },
    { id: 'I213', name: 'Stir Fry Vegetables French Frozen', categoryId: 'C12' },
    { id: 'I214', name: 'Stir Fry Vegetables Mushroom Frozen', categoryId: 'C12' },
    { id: 'I215', name: 'Stir Fry Vegetables Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I216', name: 'Tomatoes Fresh', categoryId: 'C12' },
    { id: 'I217', name: 'Brussel Sprouts Fresh', categoryId: 'C12' },
    { id: 'I218', name: 'Corn Fresh', categoryId: 'C12' },
    { id: 'I219', name: 'Mixed Vegetables Fresh', categoryId: 'C12' },
    { id: 'I220', name: 'Mushrooms Black Fresh', categoryId: 'C12' },
    { id: 'I221', name: 'Onions Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I222', name: 'Patti Pans Fresh', categoryId: 'C12' },
    { id: 'I223', name: 'Peas Fresh', categoryId: 'C12' },
    { id: 'I224', name: 'Peppers Green Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I225', name: 'Peppers Red Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I226', name: 'Peppers Yellow Fresh Pre-Cut', categoryId: 'C12' },
    { id: 'I227', name: 'Butternut Frozen', categoryId: 'C12' },
    { id: 'I228', name: 'Brussels Sprout Frozen', categoryId: 'C12' },
    { id: 'I229', name: 'Salad Pre-Made Chalaka Salad', categoryId: 'C12' },
    { id: 'I230', name: 'Salad Pre-Made Beetroot', categoryId: 'C12' },
    { id: 'I231', name: 'Salad Pre-Made Coleslaw', categoryId: 'C12' },
    { id: 'I232', name: 'Salad Pre-Made Potato Salad', categoryId: 'C12' },
    { id: 'I233', name: 'Peaches Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I234', name: 'Nectarines Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I235', name: 'Litchis Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I236', name: 'Mangoes Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I237', name: 'Grapes Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I238', name: 'Apples Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I239', name: 'Bananas Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I240', name: 'Tangerines (Nartjies) Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I241', name: 'Papayas Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I242', name: 'Pears Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I243', name: 'Melon Sweet (Spanspek) Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I244', name: 'Watermelons Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I245', name: 'Pineapples Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I246', name: 'Oranges Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I247', name: 'Avocados Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I248', name: 'Lemons Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I249', name: 'Guavas Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I250', name: 'Plums Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I251', name: 'Jam Strawberry Fine', categoryId: 'C14' },
    { id: 'I252', name: 'Jam Apricot Fine', categoryId: 'C14' },
    { id: 'I253', name: 'Jam Mixed Fruit', categoryId: 'C14' },
    { id: 'I254', name: 'Peanut Butter', categoryId: 'C14' },
    { id: 'I255', name: 'Syrup', categoryId: 'C14' },
    { id: 'I256', name: 'Extract Meat Spread', categoryId: 'C14' },
    { id: 'I257', name: 'Extract Vegetables Spread', categoryId: 'C14' },
    { id: 'I258', name: 'Jam Strawberry', categoryId: 'C14' },
    { id: 'I259', name: 'Cheese Spreads', categoryId: 'C14' },
    { id: 'I260', name: 'Fish Paste', categoryId: 'C14' },
    { id: 'I261', name: 'Honey', categoryId: 'C14' },
    { id: 'I262', name: 'Jam Orange Marmalade', categoryId: 'C14' },
    { id: 'I263', name: 'Jam Peach Fine', categoryId: 'C14' },
    { id: 'I264', name: 'Coffee Granules Instant', categoryId: 'C15' },
    { id: 'I265', name: 'Bags Tea', categoryId: 'C15' },
    { id: 'I266', name: 'Bags Tea Rooibos', categoryId: 'C15' },
    { id: 'I267', name: 'Water Bottled Mineral', categoryId: 'C15' },
    { id: 'I268', name: 'Mageu Banana Flavour (250ml)', categoryId: 'C15' },
    { id: 'I269', name: 'Mageu Cream Flavour (250ml)', categoryId: 'C15' },
    { id: 'I270', name: 'Coffee Roasted Ground', categoryId: 'C15' },
    { id: 'I271', name: 'Hot Chocolate', categoryId: 'C15' },
    { id: 'I272', name: 'Milo', categoryId: 'C15' },
    { id: 'I273', name: 'Sorghum Drink Instant', categoryId: 'C15' },
    { id: 'I274', name: 'Juice Fruit Punch Concentrated', categoryId: 'C16' },
    { id: 'I275', name: 'Juice Guava Concentrated', categoryId: 'C16' },
    { id: 'I276', name: 'Juice Litchi Concentrated', categoryId: 'C16' },
    { id: 'I277', name: 'Juice Mango Concentrated', categoryId: 'C16' },
    { id: 'I278', name: 'Juice Orange Concentrated', categoryId: 'C16' },
    { id: 'I279', name: 'Juice Naartjie Concentrated', categoryId: 'C16' },
    { id: 'I280', name: 'Juice Granadilla Concentrated', categoryId: 'C16' },
    { id: 'I281', name: 'Juice Pre-mix all flavours', categoryId: 'C16' },
    { id: 'I282', name: 'Assorted Sodas (330Ml)', categoryId: 'C16' },
    { id: 'I283', name: 'Juice Apple Pure', categoryId: 'C16' },
    { id: 'I284', name: 'Juice Apple Red', categoryId: 'C16' },
    { id: 'I285', name: 'Juice Apple White', categoryId: 'C16' },
    { id: 'I286', name: 'Juice Apricot', categoryId: 'C16' },
    { id: 'I287', name: 'Juice Granadilla', categoryId: 'C16' },
    { id: 'I288', name: 'Juice Orange And Naartjie', categoryId: 'C16' },
    { id: 'I289', name: 'Juice Orange Apple Or Grape', categoryId: 'C16' },
    { id: 'I290', name: 'Juice Peach Concentrated', categoryId: 'C16' },
    { id: 'I291', name: 'Juice Tomato Cocktail (200Ml)', categoryId: 'C16' },
    { id: 'I292', name: 'Tomato Sauce', categoryId: 'C17' },
    { id: 'I293', name: 'Mustard Prepared Mild', categoryId: 'C17' },
    { id: 'I294', name: 'Chutney Mild', categoryId: 'C17' },
    { id: 'I295', name: 'Worcester Sauce', categoryId: 'C17' },
    { id: 'I296', name: 'Salt Table', categoryId: 'C17' },
    { id: 'I297', name: 'Pepper White Ground', categoryId: 'C17' },
    { id: 'I298', name: 'Pepper Black Ground', categoryId: 'C17' },
    { id: 'I299', name: 'Atchar Mango', categoryId: 'C17' },
    { id: 'I300', name: 'Atchar Vegetables', categoryId: 'C17' },
    { id: 'I301', name: 'Chilli Sauce', categoryId: 'C17' },
    { id: 'I302', name: 'Chakalaka', categoryId: 'C17' },
    { id: 'I303', name: 'Salad Dressing', categoryId: 'C17' },
    { id: 'I304', name: 'Salad Dressing Lite', categoryId: 'C17' },
    { id: 'I305', name: 'Gherkins', categoryId: 'C17' },
    { id: 'I306', name: 'BBQ Sauce', categoryId: 'C17' },
    { id: 'I307', name: 'Capers', categoryId: 'C17' },
    { id: 'I308', name: 'Mixed Pickles', categoryId: 'C17' },
    { id: 'I309', name: 'Nandos Sauce', categoryId: 'C17' },
    { id: 'I310', name: 'Piccalilli', categoryId: 'C17' },
    { id: 'I311', name: 'Margarine Portions', categoryId: 'C17' },
    { id: 'I312', name: 'Butter Portions', categoryId: 'C17' },
    { id: 'I313', name: 'Salt Table Sachets', categoryId: 'C17' },
    { id: 'I314', name: 'Pepper White Sachets', categoryId: 'C17' },
    { id: 'I315', name: 'Pepper Black Sachets', categoryId: 'C17' },
    { id: 'I316', name: 'Jam Portions Assorted', categoryId: 'C17' },
    { id: 'I317', name: 'Baking Powder', categoryId: 'C17' },
    { id: 'I318', name: 'Yeast Instant Sachets', categoryId: 'C17' },
    { id: 'I319', name: 'Bicarbonate Of Soda', categoryId: 'C17' },
    { id: 'I320', name: 'Cake Flour', categoryId: 'C17' },
    { id: 'I321', name: 'Cooking Oil Canola', categoryId: 'C17' },
    { id: 'I322', name: 'Cooking Oil Sunflower', categoryId: 'C17' },
    { id: 'I323', name: 'Custard Powder', categoryId: 'C17' },
    { id: 'I324', name: 'Cocoa Powder', categoryId: 'C17' },
    { id: 'I325', name: 'Gravy Powder', categoryId: 'C17' },
    { id: 'I326', name: 'Stock Powder Chicken', categoryId: 'C17' },
    { id: 'I327', name: 'Stock Powder Beef', categoryId: 'C17' },
    { id: 'I328', name: 'Stock Powder Vegetable', categoryId: 'C17' },
    { id: 'I329', name: 'Tomato Paste', categoryId: 'C17' },
    { id: 'I330', name: 'Mayonnaise', categoryId: 'C17' },
    { id: 'I331', name: 'Vinegar', categoryId: 'C17' },
    { id: 'I332', name: 'Beans Butter Dry', categoryId: 'C17' },
    { id: 'I333', name: 'Sugar Beans', categoryId: 'C17' },
    { id: 'I334', name: 'Lentils Brown', categoryId: 'C17' },
    { id: 'I335', name: 'Split Peas', categoryId: 'C17' },
    { id: 'I336', name: 'Corn Flour', categoryId: 'C17' },
    { id: 'I337', name: 'Essence Vanilla', categoryId: 'C17' },
    { id: 'I338', name: 'Dried Fruit Salad', categoryId: 'C17' },
    { id: 'I339', name: 'Raisins', categoryId: 'C17' },
    { id: 'I340', name: 'Coconut Prepared', categoryId: 'C17' },
    { id: 'I341', name: 'Gravy Mix Beef Bisto', categoryId: 'C17' },
    { id: 'I342', name: 'Lentils Dry', categoryId: 'C17' },
    { id: 'I343', name: 'Stock Cubes Beef  (24 CUBES)', categoryId: 'C17' },
    { id: 'I344', name: 'Stock Cubes Chicken  (24 CUBES)', categoryId: 'C17' },
    { id: 'I345', name: 'Vinegar Brown', categoryId: 'C17' },
    { id: 'I346', name: 'Dates', categoryId: 'C17' },
    { id: 'I347', name: 'Dried Apricots', categoryId: 'C17' },
    { id: 'I348', name: 'Dried Currents', categoryId: 'C17' },
    { id: 'I349', name: 'Dried Peaches', categoryId: 'C17' },
    { id: 'I350', name: 'Dried Prunes', categoryId: 'C17' },
    { id: 'I351', name: 'Dried Sultanas', categoryId: 'C17' },
    { id: 'I352', name: 'Lemon Juice', categoryId: 'C17' },
    { id: 'I353', name: 'Soya Sauce', categoryId: 'C17' },
    { id: 'I354', name: 'Tinned Apricots', categoryId: 'C17' },
    { id: 'I355', name: 'Tinned Pears', categoryId: 'C17' },
    { id: 'I356', name: 'Tinned Mixed Fruit Salad', categoryId: 'C17' },
    { id: 'I357', name: 'Tinned Peaches', categoryId: 'C17' },
    { id: 'I358', name: 'Tinned Pineapple', categoryId: 'C17' },
    { id: 'I359', name: 'Barbeque Spice', categoryId: 'C18' },
    { id: 'I360', name: 'Chicken Spice', categoryId: 'C18' },
    { id: 'I361', name: 'Aromat Seasoning Salt', categoryId: 'C18' },
    { id: 'I362', name: 'Bay Leaves Whole', categoryId: 'C18' },
    { id: 'I363', name: 'Breyani Mix', categoryId: 'C18' },
    { id: 'I364', name: 'Cinnamon Ground', categoryId: 'C18' },
    { id: 'I365', name: 'Coriander Whole', categoryId: 'C18' },
    { id: 'I366', name: 'Mixed Herbs', categoryId: 'C18' },
    { id: 'I367', name: 'Paprika Ground', categoryId: 'C18' },
    { id: 'I368', name: 'Pepper Cayenne Ground', categoryId: 'C18' },
    { id: 'I369', name: 'Peri Peri Ground', categoryId: 'C18' },
    { id: 'I370', name: 'Turmeric Ground', categoryId: 'C18' },
    { id: 'I371', name: 'Sweet Basil Dried', categoryId: 'C18' },
    { id: 'I372', name: 'Thyme Ground', categoryId: 'C18' },
    { id: 'I373', name: 'Curry Powder Blend Ground', categoryId: 'C18' },
    { id: 'I374', name: 'Parsley Fresh', categoryId: 'C18' },
    { id: 'I375', name: 'Celery Fresh', categoryId: 'C18' },
    { id: 'I376', name: 'Garlic Fresh', categoryId: 'C18' },
    { id: 'I377', name: 'Ginger Fresh', categoryId: 'C18' },
    { id: 'I378', name: 'Rosemary Fresh', categoryId: 'C18' },
    { id: 'I379', name: 'Spring Onions Fresh', categoryId: 'C18' },
    { id: 'I380', name: 'Sweet Basil Fresh', categoryId: 'C18' },
    { id: 'I381', name: 'Coriander Fresh', categoryId: 'C18' },
    { id: 'I382', name: 'Coriander Powder', categoryId: 'C18' },
    { id: 'I383', name: 'Cloves Ground', categoryId: 'C18' },
    { id: 'I384', name: 'Cumin Powder', categoryId: 'C18' },
    { id: 'I385', name: 'Cumin Seeds', categoryId: 'C18' },
    { id: 'I386', name: 'Dried Parsley', categoryId: 'C18' },
    { id: 'I387', name: 'Fish Spice', categoryId: 'C18' },
    { id: 'I388', name: 'Garlic Dry Flakes', categoryId: 'C18' },
    { id: 'I389', name: 'Mustard Powder Ground', categoryId: 'C18' },
    { id: 'I390', name: 'Mustard Seeds Black', categoryId: 'C18' },
    { id: 'I391', name: 'Nutmeg Ground', categoryId: 'C18' },
    { id: 'I392', name: 'Pepper Corns Black', categoryId: 'C18' },
    { id: 'I393', name: 'Potato Spice', categoryId: 'C18' },
    { id: 'I394', name: 'Rice Spice', categoryId: 'C18' },
    { id: 'I395', name: 'Steak and Chop', categoryId: 'C18' },
    { id: 'I396', name: 'Tamarind', categoryId: 'C18' },
    { id: 'I397', name: 'Vegetable Spice', categoryId: 'C18' },
    { id: 'I398', name: 'Jelly Raspberry', categoryId: 'C19' },
    { id: 'I399', name: 'Jelly Lemon', categoryId: 'C19' },
    { id: 'I400', name: 'Jelly Orange', categoryId: 'C19' },
    { id: 'I401', name: 'Jelly Greengage', categoryId: 'C19' },
    { id: 'I402', name: 'Jelly Strawberry', categoryId: 'C19' },
    { id: 'I403', name: 'Pre-Prepared Malva Pudding', categoryId: 'C19' },
    { id: 'I404', name: 'Pre-Prepared Cake Slice', categoryId: 'C19' },
    { id: 'I405', name: 'Pre-Prepared Cake Loaves', categoryId: 'C19' },
    { id: 'I406', name: 'Pre-Prepared Hot Crossed Buns', categoryId: 'C19' },
    { id: 'I407', name: 'Pre-Prepared Cream Buns', categoryId: 'C19' },
    { id: 'I408', name: 'Pre-Prepared Assorted Lemmington', categoryId: 'C19' },
    { id: 'I409', name: 'Pre-Prepared Plain Sponges', categoryId: 'C19' },
    { id: 'I410', name: 'Pre-Prepared Doghnuts Fresh Cream', categoryId: 'C19' },
    { id: 'I411', name: 'Pre-Prepared Doghnuts Butter Cream', categoryId: 'C19' },
    { id: 'I412', name: 'Pre-Prepared Jelly & Custard', categoryId: 'C19' },
    { id: 'I413', name: 'Pre-Prepared Mint Caramel Crisp', categoryId: 'C19' },
    { id: 'I414', name: 'Soup Chicken', categoryId: 'C20' },
    { id: 'I415', name: 'Soup Brown Onion', categoryId: 'C20' },
    { id: 'I416', name: 'Soup Minestrone', categoryId: 'C20' },
    { id: 'I417', name: 'Soup Mushroom', categoryId: 'C20' },
    { id: 'I418', name: 'Soup Oxtail', categoryId: 'C20' },
    { id: 'I419', name: 'Soup Thick Vegetable', categoryId: 'C20' },
    { id: 'I420', name: 'Soup Tomato', categoryId: 'C20' },
    { id: 'I421', name: 'Soup White Onion', categoryId: 'C20' },
    { id: 'I422', name: 'Sachets Pepper (5G)', categoryId: 'C21' },
    { id: 'I423', name: 'Sachets Salt (5G)', categoryId: 'C21' },
    { id: 'I424', name: 'Sachets Chutney Mild (8G)', categoryId: 'C21' },
    { id: 'I425', name: 'Sachets Mustard Prepared (8G)', categoryId: 'C21' },
    { id: 'I426', name: 'Sachets Tomato Sauce (8G)', categoryId: 'C21' },
    { id: 'I427', name: 'Sachets Coffee Granules Instant', categoryId: 'C21' },
    { id: 'I428', name: 'Sachets Sugar (5G)', categoryId: 'C21' },
    { id: 'I429', name: 'Portions Jam Apricot (20G)', categoryId: 'C21' },
    { id: 'I430', name: 'Portions Jam Mixed Fruit (20G)', categoryId: 'C21' },
    { id: 'I431', name: 'Portions Jam Strawberry (20G)', categoryId: 'C21' },
    { id: 'I432', name: 'Portions Honey (20G)', categoryId: 'C21' },
    { id: 'I433', name: 'Portions Extract Vegetables Spread (8G)', categoryId: 'C21' },
    { id: 'I434', name: 'Portions Peanut Butter (15G)', categoryId: 'C21' },
    { id: 'I435', name: 'Portions Butter', categoryId: 'C21' },
    { id: 'I436', name: 'Portions Margarine', categoryId: 'C21' },
    { id: 'I437', name: 'Portions Cheese Gouda (15G)', categoryId: 'C21' },
    { id: 'I438', name: 'Sachets Worcester Sauce (8G)', categoryId: 'C21' },
    { id: 'I439', name: 'Portions Jam Assorted (20G)', categoryId: 'C21' },
    { id: 'I440', name: 'Portions Jam Peach Fine (20G)', categoryId: 'C21' },
    { id: 'I441', name: 'Portions Jam Plum Fine (20G)', categoryId: 'C21' },
    { id: 'I442', name: 'Assorted Simba Chips (36g)', categoryId: 'C21' },
    { id: 'I443', name: 'Assorted Chocolate', categoryId: 'C21' },
    { id: 'I444', name: 'Individually Wrapped Mixed Biscuits (9g)', categoryId: 'C21' },
    { id: 'I445', name: 'Mango Sauce', categoryId: 'C22' },
    { id: 'I446', name: 'Strawberry Sauce', categoryId: 'C22' },
];


const findRecipeCategory = (name: string) => allRecipeCategories.find(c => c.name === name)!;

export const allRecipes: Recipe[] = [
    {
        id: 'R1', name: 'Cold Cucumber Soup', description: 'A refreshing cold soup.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I125', type: 'ingredient', quantity: 250, uom: 'ml' }, { id: 'I352', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I197', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I328', type: 'ingredient', quantity: 500, uom: 'ml' }, { id: 'I202', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I197', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I380', type: 'ingredient', quantity: 4, uom: 'each' }
        ]
    },
    {
        id: 'R2', name: 'Cold Vegetable Terrine', description: 'A layered vegetable terrine.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I180', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I181', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I317', type: 'ingredient', quantity: 5, uom: 'each' }, { id: 'I1', type: 'ingredient', quantity: 9, uom: 'each' }, { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I358', type: 'ingredient', quantity: 2500, uom: 'ml' }, { id: 'I201', type: 'ingredient', quantity: 0.375, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.75, uom: 'ml' },
            { id: 'I391', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I185', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I206', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I143', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I119', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I193', type: 'ingredient', quantity: 0.5, uom: 'g' }
        ]
    },
    {
        id: 'R3', name: 'Aspic Trout', description: 'Trout in a savory jelly.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I358', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I362', type: 'ingredient', quantity: 6, uom: 'each' }, { id: 'I202', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.075, uom: 'ml' },
            { id: 'I25', type: 'ingredient', quantity: 390, uom: 'g' }, { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I270', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: 'I380', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I362', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I317', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: 'I197', type: 'ingredient', quantity: 0.15, uom: 'g' }
        ]
    },
    {
        id: 'R4', name: 'Oak Smoked Chicken Breasts', description: 'Smoked chicken with a delicate flavor.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I392', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I79', type: 'ingredient', quantity: 0.7, uom: 'g' }, { id: 'I362', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I296', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I392', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I146', type: 'ingredient', quantity: 0.15, uom: 'g' }
        ]
    },
    {
        id: 'R5', name: 'Green Fig Preserve (Confit)', description: 'Sweet preserved green figs.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I267', type: 'ingredient', quantity: 1500, uom: 'ml' }, { id: 'I319', type: 'ingredient', quantity: 0.025, uom: 'ml' }, { id: 'I145', type: 'ingredient', quantity: 1250, uom: 'g' },
            { id: 'I235', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.02, uom: 'ml' }
        ]
    },
    {
        id: 'R6', name: 'Lemon And Lime Sorbet', description: 'A zesty and refreshing sorbet.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I145', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I267', type: 'ingredient', quantity: 0.5, uom: 'ml' }, { id: 'I248', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }
        ]
    },
    {
        id: 'R7', name: 'Braised Spinach And Mushroom Roulade', description: 'A savory roulade with spinach and mushrooms.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I320', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 0.225, uom: 'g' },
            { id: 'I293', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I212', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I118', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I114', type: 'ingredient', quantity: 0.15, uom: 'ml' },
            { id: 'I391', type: 'ingredient', quantity: 0.003, uom: 'g' }, { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R8', name: 'Chicken Galantine Coated With White Chaud Froid', description: 'An elegant chicken dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I317', type: 'ingredient', quantity: 10, uom: 'each' }, { id: 'I45', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I54', type: 'ingredient', quantity: 0.95, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.07, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: 'I111', type: 'ingredient', quantity: 1000, uom: 'ml' }, { id: 'I143', type: 'ingredient', quantity: 0.07, uom: 'g' }, { id: 'I64', type: 'ingredient', quantity: 0.35, uom: 'g' },
            { id: 'I48', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I78', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 1000, uom: 'ml' },
            { id: 'I70', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: 'I13', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 0.04, uom: 'g' },
            { id: 'I13', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I81', type: 'ingredient', quantity: 1800, uom: 'g' }, { id: 'I328', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: 'I79', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R9', name: 'Granita', description: 'A semi-frozen dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I145', type: 'ingredient', quantity: 0.75, uom: 'g' }, { id: 'I238', type: 'ingredient', quantity: 0.454, uom: 'g' }, { id: 'I267', type: 'ingredient', quantity: 0.25, uom: 'ml' }
        ]
    },
    {
        id: 'R10', name: 'Mango Chutney', description: 'A sweet and spicy chutney.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I236', type: 'ingredient', quantity: 1500, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I376', type: 'ingredient', quantity: 0.004, uom: 'g' },
            { id: 'I351', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I390', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I377', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I202', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I345', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I301', type: 'ingredient', quantity: 0.0065, uom: 'g' }
        ]
    },
    {
        id: 'R11', name: 'Apple Crumble', description: 'A comforting dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I143', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I383', type: 'ingredient', quantity: 0.004, uom: 'g' },
            { id: 'I145', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I146', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I238', type: 'ingredient', quantity: 0.6, uom: 'g' },
            { id: 'I142', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.175, uom: 'g' }
        ]
    },
    {
        id: 'R12', name: 'Upside Down Nectarine Flan', description: 'A fruity and delicious flan.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I320', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I143', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I111', type: 'ingredient', quantity: 0.07, uom: 'ml' }, { id: 'I145', type: 'ingredient', quantity: 0.083, uom: 'g' }, { id: 'I234', type: 'ingredient', quantity: 0.852, uom: 'g' },
            { id: 'I337', type: 'ingredient', quantity: 0.005, uom: 'ml' }, { id: 'I144', type: 'ingredient', quantity: 0.25, uom: 'ml' }
        ]
    },
    {
        id: 'R13', name: 'Paw-Paw Mouse', description: 'A light and fruity mousse.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I261', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I241', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.15, uom: 'ml' },
            { id: 'I241', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R14', name: 'Beetroot Crisps', description: 'A healthy and crunchy snack.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I182', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I321', type: 'ingredient', quantity: 30, uom: 'ml' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R15', name: 'Caramelised Sweet Potato', description: 'A sweet and savory side dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I146', type: 'ingredient', quantity: 0.11, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.058, uom: 'g' }, { id: 'I111', type: 'ingredient', quantity: 0.7, uom: 'ml' },
            { id: 'I161', type: 'ingredient', quantity: 0.228, uom: 'g' }
        ]
    },
    {
        id: 'R16', name: 'Spinach And Feta Quiche', description: 'A classic savory tart.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I376', type: 'ingredient', quantity: 0.012, uom: 'g' }, { id: 'I121', type: 'ingredient', quantity: 0.125, uom: 'g' },
            { id: 'I118', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.001, uom: 'g' },
            { id: 'I201', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.115, uom: 'g' },
            { id: 'I111', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I297', type: 'ingredient', quantity: 0.001, uom: 'g' },
            { id: 'I210', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I202', type: 'ingredient', quantity: 0.11, uom: 'g' },
            { id: 'I322', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I143', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 250, uom: 'g' }
        ]
    },
    {
        id: 'R17', name: 'Pecan Nut Tart', description: 'A sweet and nutty tart.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I146', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I393', type: 'ingredient', quantity: 0.375, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.045, uom: 'g' },
            { id: 'I255', type: 'ingredient', quantity: 0.2, uom: 'ml' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I145', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.045, uom: 'g' }
        ]
    },
    {
        id: 'R18', name: 'Potato Duchess', description: 'Elegant piped potatoes.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I157', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: 'I296', type: 'ingredient', quantity: 0.001, uom: 'g' }, { id: 'I297', type: 'ingredient', quantity: 0.001, uom: 'g' }
        ]
    },
    {
        id: 'R19', name: 'Lancashire Hot Pot', description: 'A hearty British stew.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I202', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I362', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I157', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I59', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: 'I193', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I372', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.03, uom: 'ml' },
            { id: 'I320', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I327', type: 'ingredient', quantity: 1000, uom: 'ml' }
        ]
    },
    {
        id: 'R20', name: 'Lyonnaise Potato', description: 'Potatoes cooked with onions.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I202', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I157', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R21', name: 'Grilled Potato Bake', description: 'A creamy potato bake.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I376', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I371', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I157', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.2, uom: 'ml' }, { id: 'I120', type: 'ingredient', quantity: 50, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I298', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I362', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R22', name: 'Potato Baskets', description: 'Crispy potato baskets.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I321', type: 'ingredient', quantity: 0.75, uom: 'ml' }, { id: 'I144', type: 'ingredient', quantity: 0.03, uom: 'ml' }, { id: 'I270', type: 'ingredient', quantity: 0.07, uom: 'ml' },
            { id: 'I157', type: 'ingredient', quantity: 0.9, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I374', type: 'ingredient', quantity: 0.02, uom: 'g' }
        ]
    },
    {
        id: 'R23', name: 'Warm Tofu And Asparagus Salad', description: 'A healthy and flavorful salad.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I321', type: 'ingredient', quantity: 0.02, uom: 'ml' }, { id: 'I202', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I181', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I216', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I200', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I376', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I328', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I12', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I385', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I352', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I385', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R24', name: 'Soya Chilli Con Carne', description: 'A vegetarian take on a classic.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I216', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I366', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I327', type: 'ingredient', quantity: 0.5, uom: 'ml' },
            { id: 'I329', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I376', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I384', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I369', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I333', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I3', type: 'ingredient', quantity: 0.4, uom: 'g' }
        ]
    },
    {
        id: 'R25', name: 'Vegetable Moulds (Mousse)', description: 'A light and airy vegetable mousse.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I203', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I193', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }
        ]
    },
    {
        id: 'R26', name: 'Grilled Polenta', description: 'A simple and delicious side dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I321', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I366', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I298', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I120', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I372', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I148', type: 'ingredient', quantity: 0.375, uom: 'g' }
        ]
    },
    {
        id: 'R27', name: 'Gnocchi', description: 'Soft potato dumplings.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I391', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I292', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I157', type: 'ingredient', quantity: 0.3, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I143', type: 'ingredient', quantity: 0.025, uom: 'g' }
        ]
    },
    {
        id: 'R28', name: 'Ravioli With Fish And Mushroom Filling', description: 'A delicate and flavorful pasta dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I325', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I374', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I119', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I320', type: 'ingredient', quantity: 0.3, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.035, uom: 'ml' }, { id: 'I336', type: 'ingredient', quantity: 0.06, uom: 'ml' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 150, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.2, uom: 'g' }
        ]
    },
    {
        id: 'R29', name: 'Cannelloni Stuffed With Mince, Spinach And Herbs', description: 'A hearty baked pasta dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I119', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I90', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I325', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I320', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I3', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I366', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I119', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I366', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I120', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I51', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I297', type: 'ingredient', quantity: 0.02, uom: 'g' }
        ]
    },
    {
        id: 'R30', name: 'Rice Noodle Salad With Duck, Orange, And Thai Coconut Dressing', description: 'A vibrant and refreshing salad.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I321', type: 'ingredient', quantity: 0.03, uom: 'ml' }, { id: 'I380', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I57', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I381', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I246', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I111', type: 'ingredient', quantity: 0.02, uom: 'ml' }, { id: 'I175', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I202', type: 'ingredient', quantity: 0.15, uom: 'g' }
        ]
    },
    {
        id: 'R31', name: 'Thai Coconut Dressing', description: 'A creamy and tangy dressing.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.025, uom: 'ml' }, { id: 'I331', type: 'ingredient', quantity: 0.06, uom: 'ml' },
            { id: 'I301', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I145', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I111', type: 'ingredient', quantity: 0.125, uom: 'ml' },
            { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R32', name: 'Pumpkin Tortellini With Brown Butter Balsamic Vinegar', description: 'A delicious autumn pasta dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I208', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I331', type: 'ingredient', quantity: 0.025, uom: 'ml' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I321', type: 'ingredient', quantity: 0.012, uom: 'ml' }, { id: 'I321', type: 'ingredient', quantity: 0.035, uom: 'ml' }, { id: 'I379', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I391', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I372', type: 'ingredient', quantity: 0.015, uom: 'g' },
            { id: 'I210', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I364', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I143', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R33', name: 'Oatmeal Cookies', description: 'Classic chewy oatmeal cookies.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I319', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I89', type: 'ingredient', quantity: 0.06, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.001, uom: 'g' }, { id: 'I147', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I146', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I143', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.185, uom: 'g' }, { id: 'I340', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I339', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I255', type: 'ingredient', quantity: 0.03, uom: 'ml' }
        ]
    },
    {
        id: 'R34', name: 'Corn Bread', description: 'A moist and delicious cornbread.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I164', type: 'ingredient', quantity: 0.34, uom: 'g' }, { id: 'I317', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I111', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I296', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.18, uom: 'g' },
            { id: 'I143', type: 'ingredient', quantity: 0.155, uom: 'g' }, { id: 'I148', type: 'ingredient', quantity: 0.09, uom: 'g' }
        ]
    },
    {
        id: 'R35', name: 'Chateaubriand', description: 'A classic and elegant beef dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I67', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I268', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I392', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.04, uom: 'ml' }
        ]
    },
    {
        id: 'R36', name: 'Stuffed Roast Leg Of Lamb (Jus Rôti)', description: 'A succulent and flavorful roast lamb.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I73', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I193', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I385', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I338', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I327', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I298', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I202', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I62', type: 'ingredient', quantity: 2200, uom: 'g' },
            { id: 'I321', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I210', type: 'ingredient', quantity: 0.28, uom: 'g' }, { id: 'I372', type: 'ingredient', quantity: 0.015, uom: 'g' },
            { id: 'I375', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I121', type: 'ingredient', quantity: 0.17, uom: 'g' }
        ]
    },
    {
        id: 'R37', name: 'Yorkshire Pudding', description: 'A classic British side dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I111', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I321', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: 'I320', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R38', name: 'Fillet De Pork Au Paprika', description: 'A creamy and flavorful pork dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I63', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I367', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I292', type: 'ingredient', quantity: 0.012, uom: 'ml' },
            { id: 'I125', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I379', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R39', name: 'Chicken Kiev', description: 'A classic breaded chicken dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I368', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I320', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I90', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I79', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I143', type: 'ingredient', quantity: 0.045, uom: 'g' }
        ]
    },
    {
        id: 'R40', name: 'Roast Turkey With Stuffing', description: 'A festive and flavorful roast turkey.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I297', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.04, uom: 'g' },
            { id: 'I315', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I81', type: 'ingredient', quantity: 5000, uom: 'g' },
            { id: 'I17', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I235', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I202', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I314', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I372', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.3, uom: 'ml' },
            { id: 'I143', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I327', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I145', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I90', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I73', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I374', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I13', type: 'ingredient', quantity: 0.3, uom: 'g' }, { id: 'I368', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I111', type: 'ingredient', quantity: 0.375, uom: 'ml' }
        ]
    },
    {
        id: 'R41', name: 'Smoked Beef Carpaccio', description: 'A delicate and flavorful appetizer.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I248', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I200', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.75, uom: 'g' },
            { id: 'I120', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I381', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I145', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I67', type: 'ingredient', quantity: 500, uom: 'g' }, { id: 'I331', type: 'ingredient', quantity: 0.015, uom: 'ml' },
            { id: 'I319', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I319', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R42', name: 'Venison Potjie', description: 'A hearty and flavorful stew.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I296', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I78', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I377', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I261', type: 'ingredient', quantity: 0.04, uom: 'ml' }, { id: 'I146', type: 'ingredient', quantity: 0.03, uom: 'g' },
            { id: 'I321', type: 'ingredient', quantity: 0.04, uom: 'ml' }, { id: 'I328', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I297', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I336', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R43', name: 'Rognons Sautés Turbigo', description: 'A classic French kidney dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I73', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I21', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I325', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R44', name: 'Coeurs D’Agneau Braisés', description: 'A hearty and flavorful lamb heart dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I297', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I248', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I325', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I327', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I329', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I73', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I90', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I202', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I372', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I374', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I193', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R45', name: 'Bisqué', description: 'A creamy shellfish soup.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I196', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I268', type: 'ingredient', quantity: 0.05, uom: 'ml' },
            { id: 'I374', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.12, uom: 'g' }, { id: 'I368', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I329', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I20', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I376', type: 'ingredient', quantity: 0.03, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I320', type: 'ingredient', quantity: 0.06, uom: 'g' }
        ]
    },
    {
        id: 'R46', name: 'Grilled Round Fish', description: 'A simple and healthy grilled fish dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I111', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I317', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I321', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I320', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I25', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R47', name: 'Fish Brochettes', description: 'Flavorful fish skewers.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I216', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.1, uom: 'ml' },
            { id: 'I374', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I177', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: 'I321', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.05, uom: 'ml' },
            { id: 'I52', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R48', name: 'Homard Au Langouste Thermidor', description: 'A classic and elegant lobster dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I293', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I270', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I143', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I379', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I119', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I120', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I20', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I111', type: 'ingredient', quantity: 0.2, uom: 'ml' }
        ]
    },
    {
        id: 'R49', name: 'Brochettes De Crevettes', description: 'Flavorful prawn skewers.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I352', type: 'ingredient', quantity: 0.1, uom: 'ml' }, { id: 'I238', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I344', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: 'I320', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I339', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.025, uom: 'ml' },
            { id: 'I20', type: 'ingredient', quantity: 12, uom: 'each' }, { id: 'I377', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I373', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I340', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I376', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I298', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I329', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.01, uom: 'ml' }, { id: 'I294', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I202', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R50', name: 'Paella', description: 'A classic Spanish rice dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I29', type: 'ingredient', quantity: 0.26, uom: 'g' }, { id: 'I20', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I20', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I4', type: 'ingredient', quantity: 0.35, uom: 'g' }, { id: 'I20', type: 'ingredient', quantity: 0.6, uom: 'g' },
            { id: 'I329', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I202', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I203', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I328', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I166', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I376', type: 'ingredient', quantity: 0.06, uom: 'g' },
            { id: 'I321', type: 'ingredient', quantity: 0.06, uom: 'ml' }
        ]
    },
    {
        id: 'R51', name: 'Chasseur Sauce', description: 'A classic French brown sauce.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I270', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I374', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I216', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I325', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I371', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I379', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I143', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I376', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R52', name: 'Brown Stock', description: 'A rich, dark stock.', category: findRecipeCategory('Stocks, Sauces, And Soups'), courseIds: ['2'],
        ingredients: [
            { id: 'I196', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I392', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I74', type: 'ingredient', quantity: 1000, uom: 'g' }
        ]
    },
    {
        id: 'R52b', name: 'Béarnaise Sauce', description: 'A classic French sauce.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I371', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I379', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I392', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I331', type: 'ingredient', quantity: 0.05, uom: 'ml' }
        ]
    },
    {
        id: 'R53', name: 'Blonde Stock', description: 'A light-colored stock.', category: findRecipeCategory('Stocks, Sauces, And Soups'), courseIds: ['2'],
        ingredients: [
            { id: 'I392', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I196', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I79', type: 'ingredient', quantity: 1000, uom: 'g' }
        ]
    },
    {
        id: 'R54', name: 'Gravel And Dust (Dessert)', description: 'A sweet and crunchy topping.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I145', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R55', name: 'Gravel And Dust (Savoury)', description: 'A savory and crunchy topping.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I296', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I216', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R56', name: 'Scotch Eggs', description: 'A classic British picnic food.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I331', type: 'ingredient', quantity: 0.01, uom: 'ml' }, { id: 'I87', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I381', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I3', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I391', type: 'ingredient', quantity: 0.005, uom: 'g' }
        ]
    },
    {
        id: 'R57', name: 'Choux Paste', description: 'A light pastry dough.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I320', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I324', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I143', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I111', type: 'ingredient', quantity: 0.5, uom: 'ml' }
        ]
    },
    {
        id: 'R58', name: 'Cheese Straw', description: 'A savory and cheesy snack.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I120', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I368', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I119', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I372', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: 'I320', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I298', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.015, uom: 'ml' }
        ]
    },
    {
        id: 'R59', name: 'Shortbread Dough', description: 'A classic buttery dough.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I320', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I143', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R60', name: 'Piped Biscuits', description: 'Delicate and decorative biscuits.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I145', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I352', type: 'ingredient', quantity: 0.03, uom: 'g' }, { id: 'I338', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I142', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I337', type: 'ingredient', quantity: 0.015, uom: 'ml' }
        ]
    },
    {
        id: 'R61', name: 'Brandy Snaps', description: 'A classic crunchy biscuit.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I145', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I235', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I364', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.25, uom: 'ml' },
            { id: 'I255', type: 'ingredient', quantity: 0.125, uom: 'ml' }
        ]
    },
    {
        id: 'R62', name: 'Ginger Biscuits', description: 'A classic spiced biscuit.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I319', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I255', type: 'ingredient', quantity: 0.45, uom: 'ml' }, { id: 'I111', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I143', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 1000, uom: 'g' }, { id: 'I377', type: 'ingredient', quantity: 0.02, uom: 'g' }
        ]
    },
    {
        id: 'R63', name: 'Beef Samoosas', description: 'A savory and spicy pastry.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I370', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I3', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: 'I143', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I376', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I202', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I381', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I369', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I321', type: 'ingredient', quantity: 0.75, uom: 'ml' }, { id: 'I321', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I363', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I373', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R64', name: 'Gauteau St Honorè', description: 'A classic French dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I320', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I111', type: 'ingredient', quantity: 0.375, uom: 'ml' },
            { id: 'I145', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I145', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I337', type: 'ingredient', quantity: 0.01, uom: 'ml' }, { id: 'I320', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: 'I346', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 8, uom: 'each' },
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I143', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I317', type: 'ingredient', quantity: 2, uom: 'each' }
        ]
    },
    {
        id: 'R65', name: 'St Honorê Cream Fresh', description: 'A classic French pastry cream.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I111', type: 'ingredient', quantity: 0.375, uom: 'ml' }, { id: 'I320', type: 'ingredient', quantity: 0.06, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 8, uom: 'each' },
            { id: 'I317', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I145', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I337', type: 'ingredient', quantity: 0.01, uom: 'ml' }
        ]
    },
    {
        id: 'R66', name: 'Chocolate Espresso And Hazelnut Roulade', description: 'A rich and decadent roulade.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I320', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 7, uom: 'each' },
            { id: 'I144', type: 'ingredient', quantity: 0.375, uom: 'ml' }, { id: 'I333', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I324', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I270', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I317', type: 'ingredient', quantity: 0.025, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.02, uom: 'g' },
            { id: 'I174', type: 'ingredient', quantity: 0.05, uom: 'g' }
        ]
    },
    {
        id: 'R67', name: 'Decorated Rich Fruit Cake', description: 'A classic fruit cake.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I348', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I248', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I364', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I319', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I338', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I366', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I339', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I351', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I320', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.15, uom: 'g' },
            { id: 'I349', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I145', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I346', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: 'I391', type: 'ingredient', quantity: 0.005, uom: 'g' }
        ]
    },
    {
        id: 'R68', name: 'Almod Paste', description: 'A sweet and nutty paste.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I145', type: 'ingredient', quantity: 1000, uom: 'g' }, { id: 'I338', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I337', type: 'ingredient', quantity: 0.01, uom: 'g' }
        ]
    },
    {
        id: 'R69', name: 'Royal Icing', description: 'A hard white icing.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I319', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I174', type: 'ingredient', quantity: 0.4, uom: 'g' },
            { id: 'I352', type: 'ingredient', quantity: 0.015, uom: 'ml' }
        ]
    },
    {
        id: 'R70', name: 'Malay Roti', description: 'A flaky and buttery flatbread.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I296', type: 'ingredient', quantity: 0.015, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I317', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I320', type: 'ingredient', quantity: 0.75, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.075, uom: 'g' }
        ]
    },
    {
        id: 'R71', name: 'Wraps', description: 'A simple and versatile flatbread.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I320', type: 'ingredient', quantity: 0.8, uom: 'g' }, { id: 'I317', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I296', type: 'ingredient', quantity: 0.005, uom: 'g' }
        ]
    },
    {
        id: 'R72', name: 'Tacos', description: 'A classic Mexican dish.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.25, uom: 'g' },
            { id: 'I148', type: 'ingredient', quantity: 0.125, uom: 'g' }
        ]
    },
    {
        id: 'R73', name: 'Lemon Meringue', description: 'A classic sweet and tangy pie.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I174', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I352', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I352', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I145', type: 'ingredient', quantity: 0.075, uom: 'g' }, { id: 'I130', type: 'ingredient', quantity: 0.397, uom: 'g' },
            { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }
        ]
    },
    {
        id: 'R74', name: 'Chicken Pie', description: 'A hearty and comforting pie.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I13', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I201', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I372', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I111', type: 'ingredient', quantity: 0.2, uom: 'ml' },
            { id: 'I321', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I202', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.015, uom: 'ml' },
            { id: 'I143', type: 'ingredient', quantity: 0.5, uom: 'g' }, { id: 'I328', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I320', type: 'ingredient', quantity: 0.03, uom: 'g' },
            { id: 'I57', type: 'ingredient', quantity: 1400, uom: 'g' }
        ]
    },
    {
        id: 'R75', name: 'Braised Pork Pie', description: 'A classic British pork pie.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I297', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I210', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I63', type: 'ingredient', quantity: 0.3, uom: 'g' },
            { id: 'I366', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I317', type: 'ingredient', quantity: 2, uom: 'each' }, { id: 'I87', type: 'ingredient', quantity: 0.05, uom: 'g' },
            { id: 'I142', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I13', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I111', type: 'ingredient', quantity: 0.1, uom: 'ml' },
            { id: 'I327', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' },
            { id: 'I320', type: 'ingredient', quantity: 0.25, uom: 'g' }
        ]
    },
    {
        id: 'R76', name: 'Fruit Mince Pie', description: 'A classic Christmas treat.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I145', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I348', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I238', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I351', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I350', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I246', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I142', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I268', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I366', type: 'ingredient', quantity: 0.005, uom: 'g' },
            { id: 'I248', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I268', type: 'ingredient', quantity: 0.06, uom: 'ml' }, { id: 'I339', type: 'ingredient', quantity: 0.1, uom: 'g' }
        ]
    },
    {
        id: 'R77', name: 'Macaroons', description: 'A classic French confection.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 6, uom: 'each' }, { id: 'I174', type: 'ingredient', quantity: 0.24, uom: 'g' }, { id: 'I174', type: 'ingredient', quantity: 0.075, uom: 'g' },
            { id: 'I145', type: 'ingredient', quantity: 0.08, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.15, uom: 'g' }, { id: 'I338', type: 'ingredient', quantity: 0.18, uom: 'g' }
        ]
    },
    {
        id: 'R78', name: 'Orange And Chocolate Soufflè', description: 'A light and airy dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I324', type: 'ingredient', quantity: 0.12, uom: 'g' }, { id: 'I324', type: 'ingredient', quantity: 0.085, uom: 'g' }, { id: 'I317', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I144', type: 'ingredient', quantity: 0.3, uom: 'ml' }, { id: 'I145', type: 'ingredient', quantity: 0.02, uom: 'g' }, { id: 'I321', type: 'ingredient', quantity: 0.01, uom: 'ml' },
            { id: 'I145', type: 'ingredient', quantity: 0.085, uom: 'g' }, { id: 'I246', type: 'ingredient', quantity: 0.17, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' },
            { id: 'I111', type: 'ingredient', quantity: 0.44, uom: 'ml' }
        ]
    },
    {
        id: 'R79', name: 'Strawberry Cheese Cake', description: 'A classic no-bake cheesecake.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I337', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.1, uom: 'g' }, { id: 'I174', type: 'ingredient', quantity: 0.025, uom: 'g' },
            { id: 'I119', type: 'ingredient', quantity: 0.6, uom: 'g' }, { id: 'I258', type: 'ingredient', quantity: 0.4, uom: 'g' }, { id: 'I174', type: 'ingredient', quantity: 0.1, uom: 'g' },
            { id: 'I317', type: 'ingredient', quantity: 0.04, uom: 'g' }, { id: 'I104', type: 'ingredient', quantity: 0.25, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.3, uom: 'ml' }
        ]
    },
    {
        id: 'R80', name: 'Baked Alaska', description: 'A classic dessert of ice cream and cake topped with browned meringue.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I268', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I111', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I337', type: 'ingredient', quantity: 0.015, uom: 'ml' },
            { id: 'I145', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I143', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I145', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 8, uom: 'each' }, { id: 'I145', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I144', type: 'ingredient', quantity: 0.125, uom: 'ml' }, { id: 'I320', type: 'ingredient', quantity: 0.2, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' },
            { id: 'I281', type: 'ingredient', quantity: 0.06, uom: 'ml' }
        ]
    },
    {
        id: 'R81', name: 'Pavlova', description: 'A meringue dessert with a crisp crust and soft, light inside.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 4, uom: 'each' }, { id: 'I145', type: 'ingredient', quantity: 0.225, uom: 'g' }, { id: 'I337', type: 'ingredient', quantity: 0.005, uom: 'ml' },
            { id: 'I296', type: 'ingredient', quantity: 0.01, uom: 'g' }, { id: 'I352', type: 'ingredient', quantity: 0.005, uom: 'ml' }, { id: 'I238', type: 'ingredient', quantity: 0.45, uom: 'g' },
            { id: 'I336', type: 'ingredient', quantity: 0.005, uom: 'g' }, { id: 'I144', type: 'ingredient', quantity: 0.29, uom: 'ml' }
        ]
    },
    {
        id: 'R82', name: 'Baileys Ice Cream Fresh', description: 'A creamy and boozy ice cream.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I337', type: 'ingredient', quantity: 0.015, uom: 'ml' }, { id: 'I1', type: 'ingredient', quantity: 6, uom: 'each' }, { id: 'I145', type: 'ingredient', quantity: 0.125, uom: 'g' },
            { id: 'I268', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I144', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I111', type: 'ingredient', quantity: 0.5, uom: 'ml' }
        ]
    },
    {
        id: 'R83', name: 'Chocolate Mouse', description: 'A light and airy chocolate dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I144', type: 'ingredient', quantity: 0.05, uom: 'ml' }, { id: 'I324', type: 'ingredient', quantity: 0.125, uom: 'g' }, { id: 'I268', type: 'ingredient', quantity: 0.01, uom: 'ml' },
            { id: 'I1', type: 'ingredient', quantity: 3, uom: 'each' }
        ]
    },
    {
        id: 'R84', name: 'Cold Lemon Soufflè', description: 'A light and refreshing dessert.', category: findRecipeCategory('Chef Course'), courseIds: ['2'],
        ingredients: [
            { id: 'I144', type: 'ingredient', quantity: 0.25, uom: 'ml' }, { id: 'I317', type: 'ingredient', quantity: 3, uom: 'each' }, { id: 'I145', type: 'ingredient', quantity: 0.2, uom: 'g' },
            { id: 'I248', type: 'ingredient', quantity: 0.05, uom: 'g' }, { id: 'I1', type: 'ingredient', quantity: 5, uom: 'each' }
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

export const allScheduledRecipes: ScheduledRecipe[] = [
  { date: '2024-08-26', recipeIds: ['R1', 'R2'] },
  { date: '2024-08-28', recipeIds: ['R3'] },
];
