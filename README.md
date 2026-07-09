# LensLux E-Commerce Platform

Capture Every Moment with Professional Quality.

LensLux is a premium, elegant, and modern camera store web application designed for photographers, videographers, and content creators. Built as a university final project (UAS), it replicates a full-featured commercial camera boutique store with responsive client pages, customer panels, and a complete administrative console. All checkout flows, invoice bills, and payments are **fully simulated**.

---

## 🚀 Instant Out-Of-The-Box Launch

LensLux uses a **unified database fallback layer**. If no Supabase credentials are configured, the app automatically transitions to a robust sandbox engine running in `localStorage`, pre-seeded with Leica, Canon, Sony cameras, lenses, blogs, and FAQ items. **No database configuration is required to immediately run, browse, purchase, and test.**

### Local Development Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run in development mode**:
   ```bash
   npm run dev
   ```

3. **Compile production build**:
   ```bash
   npm run build
   ```

---

## 🔑 Sandbox Credentials

You can log in to the application using these mock credentials to review user and admin panels:

- **Mock Customer Account**:
  - Email: `fahmi@lenslux.com`
  - Password: `user123`
- **Mock Administrator Account**:
  - Email: `admin@lenslux.com`
  - Password: `admin123`

*(Grader Tip: We added an explicit **Toggle Role** button in the top black sandbox banner so you can switch between client and administrator dashboard layouts in one click!)*

---

## 🛠️ Supabase Production Setup

To transition from the simulated localStorage engine to a real live Supabase PostgreSQL database:

1. Create a new project in your **Supabase Dashboard**.
2. Run the SQL schema query inside your Supabase **SQL Editor** (copy the schema DDL commands detailed below).
3. Copy your project URL and API anon key.
4. Duplicate the `.env.example` file and rename it to `.env`:
   ```env
   VITE_SUPABASE_URL=https://your-supabase-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
5. Restart your local development server: `npm run dev`. The black Sandbox Banner will disappear, and the app will sync with your live database tables!

---

## 🗄️ Relational DDL Schema (Supabase SQL)

Copy and run these SQL queries in your Supabase project's SQL Editor to set up tables:

```sql
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. CATEGORIES Table
create table categories (
  id uuid default uuid_generate_v4() primary key,
  name varchar(100) not null unique,
  slug varchar(100) not null unique,
  description text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. BRANDS Table
create table brands (
  id uuid default uuid_generate_v4() primary key,
  name varchar(100) not null unique,
  slug varchar(100) not null unique,
  description text,
  logo_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. PRODUCTS Table
create table products (
  id uuid default uuid_generate_v4() primary key,
  name varchar(255) not null,
  slug varchar(255) not null unique,
  description text,
  price decimal(12, 2) not null,
  discount_price decimal(12, 2),
  stock integer not null default 0,
  images text[] not null,
  specifications jsonb,
  category_id uuid references categories(id) on delete set null,
  brand_id uuid references brands(id) on delete set null,
  is_featured boolean default false,
  is_flash_sale boolean default false,
  is_new_arrival boolean default true,
  rating decimal(3, 2) default 5.00,
  sales_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. PROFILES Table (linked to Supabase auth.users)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name varchar(255),
  phone varchar(50),
  role varchar(50) default 'user',
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. ADDRESSES Table
create table addresses (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade,
  recipient_name varchar(255) not null,
  phone varchar(50) not null,
  address_line text not null,
  province varchar(100) not null,
  city varchar(100) not null,
  postal_code varchar(20) not null,
  is_default boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. WISHLIST Table
create table wishlist (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade,
  product_id uuid references products(id) on delete cascade,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, product_id)
);

-- 7. REVIEWS Table
create table reviews (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references products(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  user_name varchar(255) not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. ORDERS Table
create table orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete set null,
  order_number varchar(100) not null unique,
  customer_name varchar(255) not null,
  phone varchar(50) not null,
  shipping_address text not null,
  shipping_details jsonb,
  subtotal decimal(12, 2) not null,
  shipping_cost decimal(12, 2) not null,
  tax decimal(12, 2) not null,
  discount decimal(12, 2) not null default 0.00,
  grand_total decimal(12, 2) not null,
  payment_method varchar(50) not null,
  payment_status varchar(50) default 'paid' not null,
  order_status varchar(50) default 'paid' not null,
  transaction_id varchar(100) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. ORDER_ITEMS Table
create table order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  product_name varchar(255) not null,
  product_price decimal(12, 2) not null,
  quantity integer not null,
  total decimal(12, 2) not null
);
```

---

## 🎨 Theme Specs & Features

- **Primary Shade**: `#111111` (Rich Black)
- **Secondary Shade**: `#FFFFFF` (Premium White)
- **Accent Color**: `#D4AF37` (Luxury Gold)
- **Background Layer**: `#F8F8F8` (Soft Light Grey)
- **Border radius**: `12px` (standard `rounded-xl`)
- **Key Client Screens**: Home banner slider, instant search catalog grid with sliders filters, detailed specs, reviews addition form, shopping cart ledger, and multi-method checkout.
- **Admin Panel Control**: Dynamic orders status selector, users list, products/categories/brands database CRUD operations.
