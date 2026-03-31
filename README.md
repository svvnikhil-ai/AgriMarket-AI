# AgriMarket AI - Farmer Marketplace

A full-stack marketplace connecting farmers directly with buyers.

## Features
- **Farmer Dashboard**: List products, track earnings, and manage orders.
- **AI Smart Tools**: 
  - AI-generated product descriptions.
  - AI market price suggestions.
  - Smart Chat Assistant for agricultural advice and shopping help.
- **Buyer Experience**: Browse nearby products, filter by category, and place orders.
- **Secure Auth**: Phone-based OTP login via Supabase.

## Setup Instructions

To get this app fully functional, you need to set up a Supabase project:

1. **Create a Supabase Project**: Go to [supabase.com](https://supabase.com) and create a new project.
2. **Database Schema**: Run the following SQL in your Supabase SQL Editor:

```sql
-- Profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  name text,
  role text check (role in ('farmer', 'buyer', 'admin')),
  phone text,
  location jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Products table
create table products (
  id uuid default gen_random_uuid() primary key,
  farmer_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  price decimal not null,
  quantity text not null,
  image_url text,
  category text,
  description text,
  location jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table profiles enable row level security;
alter table products enable row level security;

-- Policies
create policy "Public profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Products are viewable by everyone" on products for select using (true);
create policy "Farmers can insert own products" on products for insert with check (auth.uid() = farmer_id);
create policy "Farmers can update own products" on products for update using (auth.uid() = farmer_id);
```

3. **Environment Variables**:
   - Get your **Project URL** and **Anon Key** from Supabase Settings > API.
   - Add them to your AI Studio Secrets:
     - `SUPABASE_URL`
     - `SUPABASE_ANON_KEY`

4. **Restart the App**: Once the secrets are added, the app will connect to your real database.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend**: Node.js (Express), Supabase (Auth, DB, Storage).
- **AI**: Google AI Studio (Gemini 3 Flash).
