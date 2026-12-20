-- ==============================================================================
-- ZOCART E-COMMERCE DATABASE SCHEMA FOR SUPABASE
-- Run this script in your Supabase Dashboard -> SQL Editor to initialize all tables
-- ==============================================================================

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    icon VARCHAR(100),
    is_featured BOOLEAN DEFAULT false,
    item_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    original_price DECIMAL(10, 2),
    discount_percentage INTEGER DEFAULT 0,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    category_slug VARCHAR(255),
    stock INTEGER DEFAULT 10,
    sku VARCHAR(100),
    images TEXT[] DEFAULT ARRAY[]::TEXT[],
    thumbnail TEXT,
    rating DECIMAL(2, 1) DEFAULT 4.5,
    review_count INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT false,
    is_trending BOOLEAN DEFAULT false,
    is_new BOOLEAN DEFAULT true,
    tags TEXT[] DEFAULT ARRAY[]::TEXT[],
    specifications JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. PROFILES / USERS TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE,
    full_name VARCHAR(255),
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    avatar_url TEXT,
    role VARCHAR(50) DEFAULT 'customer', -- 'customer', 'admin'
    address JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number VARCHAR(50) NOT NULL UNIQUE,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(20),
    shipping_address JSONB NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    discount_amount DECIMAL(10, 2) DEFAULT 0.00,
    shipping_fee DECIMAL(10, 2) DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'processing', 'shipped', 'delivered', 'cancelled'
    payment_status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'paid', 'failed', 'refunded'
    payment_method VARCHAR(50) DEFAULT 'razorpay', -- 'razorpay', 'cod', 'upi'
    razorpay_order_id VARCHAR(255),
    razorpay_payment_id VARCHAR(255),
    tracking_number VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    product_title VARCHAR(255) NOT NULL,
    product_image TEXT,
    price DECIMAL(10, 2) NOT NULL,
    quantity INTEGER NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    selected_size VARCHAR(50),
    selected_color VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. BANNERS & PROMOTIONS TABLE
CREATE TABLE IF NOT EXISTS public.banners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255),
    badge_text VARCHAR(100),
    image_url TEXT NOT NULL,
    link_url VARCHAR(255) DEFAULT '/products',
    button_text VARCHAR(100) DEFAULT 'Shop Now',
    is_active BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    featured_category VARCHAR(255),
    price_tag VARCHAR(100),
    discount_tag VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    author_name VARCHAR(255) NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    is_verified BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. COUPONS TABLE
CREATE TABLE IF NOT EXISTS public.coupons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) NOT NULL UNIQUE,
    discount_type VARCHAR(20) DEFAULT 'percentage', -- 'percentage', 'fixed'
    discount_value DECIMAL(10, 2) NOT NULL,
    min_order_value DECIMAL(10, 2) DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    expiry_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ POLICIES
CREATE POLICY "Allow public read categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Allow public read products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow public read banners" ON public.banners FOR SELECT USING (true);
CREATE POLICY "Allow public read reviews" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Allow public read coupons" ON public.coupons FOR SELECT USING (true);
CREATE POLICY "Allow public insert orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read orders" ON public.orders FOR SELECT USING (true);
CREATE POLICY "Allow public insert order_items" ON public.order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read order_items" ON public.order_items FOR SELECT USING (true);

-- ADMIN POLICIES (Allow all for development or authenticated service role)
CREATE POLICY "Allow all actions on categories" ON public.categories FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all actions on products" ON public.products FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all actions on orders" ON public.orders FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all actions on order_items" ON public.order_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all actions on banners" ON public.banners FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all actions on coupons" ON public.coupons FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all actions on profiles" ON public.profiles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all actions on reviews" ON public.reviews FOR ALL USING (true) WITH CHECK (true);

-- SEED DATA: CATEGORIES
INSERT INTO public.categories (id, name, slug, description, image_url, icon, is_featured, item_count)
VALUES
    ('11111111-1111-1111-1111-111111111111', 'Electronics & Gadgets', 'electronics', 'Smartphones, Audio, Smart Watches & Tech Accessories', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop', 'Laptop', true, 28),
    ('22222222-2222-2222-2222-222222222222', 'Fashion & Apparel', 'fashion', 'Premium Men & Women Wear, Streetwear & Formals', 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop', 'Shirt', true, 42),
    ('33333333-3333-3333-3333-333333333333', 'Footwear & Sneakers', 'footwear', 'Athletic Running Shoes, Casual Sneakers & Boots', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop', 'Footprints', true, 19),
    ('44444444-4444-4444-4444-444444444444', 'Home & Lifestyle', 'home-lifestyle', 'Modern Home Decor, Smart Lighting & Living Essentials', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop', 'Home', true, 34),
    ('55555555-5555-5555-5555-555555555555', 'Beauty & Personal Care', 'beauty', 'Skincare, Fragrances, Grooming Kits & Wellness', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop', 'Sparkles', true, 15),
    ('66666666-6666-6666-6666-666666666666', 'Watches & Jewelry', 'watches-jewelry', 'Luxury Chronographs, Smart bands & Minimalist Rings', 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop', 'Watch', true, 22)
ON CONFLICT (slug) DO NOTHING;

-- SEED DATA: PRODUCTS
INSERT INTO public.products (title, slug, description, price, original_price, discount_percentage, category_id, category_slug, stock, sku, images, thumbnail, rating, review_count, is_featured, is_trending, is_new, tags)
VALUES
    (
        'Apex Wireless Noise Cancelling Headphones',
        'apex-wireless-noise-cancelling-headphones',
        'Immerse in studio-quality sound with adaptive active noise cancellation, 40-hour battery life, and ultra-soft memory foam ear cushions.',
        12999.00,
        18999.00,
        31,
        '11111111-1111-1111-1111-111111111111',
        'electronics',
        25,
        'ZOC-AUD-001',
        ARRAY['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=800&auto=format&fit=crop'],
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
        4.8,
        124,
        true,
        true,
        false,
        ARRAY['Headphones', 'Audio', 'Bluetooth', 'Wireless']
    ),
    (
        'Chronos Minimalist Chronograph Watch',
        'chronos-minimalist-chronograph-watch',
        'Crafted with aerospace-grade sapphire glass, Japanese quartz movement, and an interchangeable genuine Italian leather strap.',
        8499.00,
        11999.00,
        29,
        '66666666-6666-6666-6666-666666666666',
        'watches-jewelry',
        18,
        'ZOC-WAT-002',
        ARRAY['https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop'],
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
        4.9,
        89,
        true,
        true,
        true,
        ARRAY['Watch', 'Luxury', 'Accessories', 'Waterproof']
    ),
    (
        'Velocity Pro Lightweight Running Shoes',
        'velocity-pro-lightweight-running-shoes',
        'Designed for high-speed responsiveness with responsive dual-density cushioning, breathable engineered mesh, and grippy traction outsole.',
        4999.00,
        7499.00,
        33,
        '33333333-3333-3333-3333-333333333333',
        'footwear',
        40,
        'ZOC-SHOE-003',
        ARRAY['https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop'],
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
        4.7,
        210,
        true,
        false,
        true,
        ARRAY['Shoes', 'Running', 'Sneakers', 'Sports']
    ),
    (
        'Urban Oversized Heavyweight Cotton Hoodie',
        'urban-oversized-heavyweight-cotton-hoodie',
        'Custom woven 450 GSM French terry fleece offering supreme warmth, a relaxed boxy silhouette, and durable ribbed cuffs.',
        2499.00,
        3999.00,
        37,
        '22222222-2222-2222-2222-222222222222',
        'fashion',
        30,
        'ZOC-APP-004',
        ARRAY['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop'],
        'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
        4.6,
        156,
        false,
        true,
        true,
        ARRAY['Clothing', 'Hoodie', 'Streetwear', 'Fashion']
    ),
    (
        'Lumina Nordic Ceramic Table Lamp',
        'lumina-nordic-ceramic-table-lamp',
        'Warm ambient 3-level dimmable LED glow with a handcrafted textured ceramic body and linen fabric shade.',
        3299.00,
        4599.00,
        28,
        '44444444-4444-4444-4444-444444444444',
        'home-lifestyle',
        14,
        'ZOC-HOM-005',
        ARRAY['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop'],
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop',
        4.8,
        64,
        true,
        false,
        false,
        ARRAY['Home', 'Lighting', 'Lamp', 'Decor']
    ),
    (
        'Botanical Glow Vitamin C Serum & Elixir',
        'botanical-glow-vitamin-c-serum-elixir',
        'Infused with 15% pure ethyl ascorbic acid, hyaluronic acid, and botanical botanicals for brighter, radiant, even-toned skin.',
        1199.00,
        1799.00,
        33,
        '55555555-5555-5555-5555-555555555555',
        'beauty',
        55,
        'ZOC-BEA-006',
        ARRAY['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop'],
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop',
        4.9,
        340,
        true,
        true,
        false,
        ARRAY['Skincare', 'Beauty', 'Serum', 'Organic']
    )
ON CONFLICT (slug) DO NOTHING;

-- SEED DATA: BANNERS
INSERT INTO public.banners (title, subtitle, badge_text, image_url, link_url, button_text, is_active, display_order)
VALUES
    (
        'Elevate Your Everyday Lifestyle',
        'Discover cutting-edge gadgets, luxury wearables, and curated fashion essentials.',
        'SPECIAL LAUNCH OFFER • UP TO 40% OFF',
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop',
        '/products',
        'Explore Collection',
        true,
        1
    ),
    (
        'High-Performance Acoustics & Audio',
        'Studio sound precision with next-generation active noise cancellation.',
        'NEW ARRIVAL',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1600&auto=format&fit=crop',
        '/products?category=electronics',
        'Shop Audio Gear',
        true,
        2
    )
ON CONFLICT DO NOTHING;

-- SEED DATA: COUPONS
INSERT INTO public.coupons (code, discount_type, discount_value, min_order_value, is_active)
VALUES
    ('ZOCART10', 'percentage', 10.00, 999.00, true),
    ('WELCOME500', 'fixed', 500.00, 2499.00, true),
    ('FESTIVE20', 'percentage', 20.00, 4999.00, true)
ON CONFLICT (code) DO NOTHING;
