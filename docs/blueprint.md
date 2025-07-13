# **App Name**: School of Cookery – Recipe & Stock System

## Core Features:

- Recipe & Ingredient Database: Create/edit/delete recipes. Assign ingredients to each recipe with quantities and UOM. Link to inventory items (UOM conversions if needed).
- Shopping List Generator: Select multiple recipes and auto-calculate total required ingredients. Consolidate quantities per UOM. Suggest appropriate "pack sizes" based on `PackSizes` data. Output a clean Shopping List for procurement with: Ingredient, Required Qty, Recommended Order Size, Available UOM choices, Final Qty for Order. Allow manual overrides and export to PDF/print/email.
- Warehouse & Stock Management: Manage ingredient stock levels with: Opening balance, Receipts, Issued quantity, Running balance. Track reorder levels and status (e.g., below reorder level = “REORDER NOW”). Stock Actions: Manual Receiving: capture GRN, supplier, received qty. Issuing: internal demand by section/recipe. Track daily/weekly usage based on production or demand forms. Reproduce Internal Demand Form (structured digital form). Optional: use a tool to digitize the `Supp 2779` form layout.
- Internal Demand & Issue Workflow: Create demand request per kitchen/user. Auto-calculate "To Be Issued" from available stock. Issue stock → update inventory balance. Log issued history by date/kitchen/ingredient.
- Administration & Configuration: User roles: Admin, Stock Controller, Cookery Instructor. Manage UOM and Pack Sizes. Upload/update ingredient master. Set reorder thresholds. Audit log of stock transactions.

## Style Guidelines:

- Primary color: Earthy Green (#8FBC8F), evoking nature and freshness of ingredients, not suggestive of money, complementing the culinary context.
- Background color: Light Beige (#F5F5DC), providing a warm, neutral backdrop for readability.
- Accent color: Warm Coral (#F08080), drawing attention to key actions like generating shopping lists or viewing inventory details.
- Body text: 'PT Sans' (sans-serif), readable, modern, with a little personality, for all paragraph text
- Headlines: 'Playfair' (serif), elegant and fashionable for titles, to be paired with the body text above
- Use minimalist icons to represent ingredient categories, stock actions, and navigational elements. Icons should be simple and easily recognizable.
- Maintain a clean, grid-based layout for displaying recipes, shopping lists, and stock information. Prioritize readability and easy navigation.