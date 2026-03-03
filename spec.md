# Timekeepers Nepal - Premium Watch E-Commerce

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full premium watch e-commerce website for a Nepal-based brand
- Hero landing section with "Timeless Elegance" headline and "Explore Collection" CTA
- Product category sections: Luxury Swiss, Everyday Minimalist, Smartwatches
- Individual product detail view with specs, imagery, and warranty badge
- NPR pricing and local payment methods: eSewa, Khalti, Cash on Delivery
- About Us section with brand story
- Contact form in footer
- Newsletter signup in footer
- Social media links (Instagram, Facebook)

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend (Motoko)
- `Product` type: id, name, category (swiss/minimalist/smart), price (NPR), description, specs (movement, glass, case, strap, water resistance), inStock, featured
- `ContactMessage` type: name, email, phone, message, timestamp
- `NewsletterSubscriber` type: email, timestamp
- Queries: `getProducts`, `getProductsByCategory`, `getFeaturedProducts`, `getProductById`
- Updates: `submitContactMessage`, `subscribeNewsletter`, `addProduct` (admin)
- Seed data: 9 sample watches (3 per category) with realistic NPR pricing

### Frontend Pages/Sections
1. **Landing / Hero** -- Full-screen hero with brand headline, CTA button
2. **Featured Products** -- 3 highlighted watches in card grid
3. **Product Categories** -- Swiss Luxury, Everyday Minimalist, Smartwatches sections with category filter tabs
4. **Product Detail Modal/Page** -- High-res image, technical specs table, Warranty & Authenticity badge, Add to Cart
5. **Payment Methods Section** -- eSewa, Khalti, COD icons and description
6. **About Us Section** -- Brand story, craftsmanship commitment
7. **Footer** -- Newsletter signup, Instagram/Facebook links, Contact form

### Data
- 9 sample watches with names, NPR prices, specs, and category tags
- Price range: NPR 25,000 (minimalist) to NPR 850,000 (Swiss luxury)
