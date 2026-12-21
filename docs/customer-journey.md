# FLYOO – Customer Journey Documentation

## 1. Overview

FLYOO is an AI-powered local shopping application designed to connect customers with nearby local stores through a conversational shopping experience.

The application allows customers to select their location, explore nearby shops, discover products, manage their shopping cart and confirm orders.

## 2. Six-Screen Customer Journey

### Screen 1: Welcome & Location

**Purpose:**
Introduce customers to FLYOO and allow them to select their shopping or delivery location.

**Main Actions:**
- Open the FLYOO application.
- Enter location manually.
- Choose GPS-based location permission.
- Continue to the shopping experience.

**Empty State:**
Display a message asking the customer to enter or select their location.

**Error State:**
Display an error message if location permission is denied or the entered location cannot be identified.

### Screen 2: Nearby Shops

**Purpose:**
Display local shops that serve the customer's selected location.

**Main Actions:**
- View nearby shops.
- Explore available shop categories.
- Select a shop to browse its products.

**Empty State:**
Display "No shops available in your selected area" when no shops are available.

**Error State:**
Display an error message when shop information cannot be loaded.

### Screen 3: Shop Catalogue

**Purpose:**
Allow customers to browse products and categories from a selected shop.

**Main Actions:**
- Browse product categories.
- View product information.
- Search for products.
- Select products for shopping.

**Empty State:**
Display "No products available in this category" when the selected category has no products.

**Error State:**
Display an error message if the catalogue cannot be loaded.

### Screen 4: Search / AI Shopping

**Purpose:**
Help customers discover products using search and conversational AI.

**Main Actions:**
- Enter shopping requirements.
- Ask questions through the AI assistant.
- Review product suggestions.
- Explore alternative products.

**Empty State:**
Display example shopping queries and suggested categories when the search field is empty.

**Error State:**
Display an error message when the AI assistant cannot process the request.

### Screen 5: Cart

**Purpose:**
Allow customers to review selected products before confirming an order.

**Main Actions:**
- View selected products.
- Update product quantities.
- Remove unwanted products.
- Review item prices and total amount.
- Proceed to checkout.

**Empty State:**
Display "Your cart is empty" with an option to continue shopping.

**Error State:**
Display an error message if cart information cannot be loaded or updated.

### Screen 6: Order Confirmation

**Purpose:**
Confirm successfully placed orders and provide customers with order information.

**Main Actions:**
- Review order details.
- Confirm the order.
- View the generated order ID.
- Check order status.

**Empty State:**
Display an appropriate message when there are no confirmed orders.

**Error State:**
Display an error message if order confirmation fails.

## 3. Main Customer Features

- AI-powered conversational shopping.
- GPS and manual location selection.
- Nearby local shop discovery.
- Product catalogue browsing.
- Smart product suggestions.
- Shopping cart management.
- Order confirmation.
- Order status viewing.

## 4. Alternative Customer Scenarios

### Scenario 1: Product Unavailable
Inform the customer when a requested product is unavailable and suggest alternatives when available.

### Scenario 2: Location Not Enabled
Allow customers to manually enter their delivery location.

### Scenario 3: Empty Search
Display example shopping queries and suggestions.

### Scenario 4: Product Out of Stock
Inform the customer about unavailable products without displaying fake stock information.

### Scenario 5: No Nearby Shops
Inform the customer when no shops are available for the selected location.

## 5. Customer Journey Flow

Welcome & Location
↓
Nearby Shops
↓
Shop Catalogue
↓
Search / AI Shopping
↓
Cart
↓
Order Confirmation

## 6. Customer Journey Success Goals

- Simple and user-friendly shopping experience.
- Easy location selection.
- Convenient local shop discovery.
- Relevant product suggestions.
- Clear product and pricing information.
- Smooth cart management.
- Reliable order confirmation.

## 7. Development Notes

- Use placeholder data during frontend development.
- Do not display invented shops, product prices, stock information or delivery estimates.
- Actual shop and product information will be integrated through backend APIs.
- Location-based shop discovery will be integrated with the backend.
- Payment and order tracking integrations will be implemented in their respective development phases.