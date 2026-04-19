-- ============================================================
-- Random Diner App — Full DB Setup & RLS Policies
-- Run this entire script in Supabase SQL Editor
-- ============================================================

-- 1. PROFILES TABLE
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Auto-create profile on new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. PANTRY ITEMS TABLE
create table if not exists pantry_items (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  category text default 'staple',
  added_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. RECIPES TABLE
create table if not exists recipes (
  id uuid default gen_random_uuid() primary key,
  dish_name text not null,
  description text,
  image_url text,
  weirdness_score int default 5,
  difficulty text default 'Medium',
  cooking_time_mins int default 20,
  tags text[],
  safety_profile text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. RECIPE INGREDIENTS TABLE
create table if not exists recipe_ingredients (
  id uuid default gen_random_uuid() primary key,
  recipe_id uuid references recipes on delete cascade not null,
  ingredient_name text not null,
  amount text
);

-- 5. RECIPE STEPS TABLE
create table if not exists recipe_steps (
  id uuid default gen_random_uuid() primary key,
  recipe_id uuid references recipes on delete cascade not null,
  step_number int not null,
  title text not null,
  description text
);

-- 6. SAVED RECIPES TABLE (User-Recipe join)
create table if not exists saved_recipes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  recipe_id uuid references recipes not null,
  user_rating int check (user_rating >= 1 and user_rating <= 5),
  saved_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, recipe_id)
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) — REQUIRED to allow data access
-- ============================================================

-- profiles: users can only read/write their own profile
alter table profiles enable row level security;
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- pantry_items: full CRUD for own items only
alter table pantry_items enable row level security;
create policy "Users can view own pantry" on pantry_items for select using (auth.uid() = user_id);
create policy "Users can insert own pantry" on pantry_items for insert with check (auth.uid() = user_id);
create policy "Users can delete own pantry" on pantry_items for delete using (auth.uid() = user_id);

-- recipes: readable by all authenticated users, insertable by anyone
alter table recipes enable row level security;
create policy "Recipes are publicly readable" on recipes for select using (auth.role() = 'authenticated');
create policy "Authenticated users can create recipes" on recipes for insert with check (auth.role() = 'authenticated');

-- recipe_ingredients & recipe_steps: read-only for all authenticated
alter table recipe_ingredients enable row level security;
create policy "Authenticated can read ingredients" on recipe_ingredients for select using (auth.role() = 'authenticated');
create policy "Authenticated can insert ingredients" on recipe_ingredients for insert with check (auth.role() = 'authenticated');

alter table recipe_steps enable row level security;
create policy "Authenticated can read steps" on recipe_steps for select using (auth.role() = 'authenticated');
create policy "Authenticated can insert steps" on recipe_steps for insert with check (auth.role() = 'authenticated');

-- saved_recipes: full CRUD for own saves only
alter table saved_recipes enable row level security;
create policy "Users can view own saved recipes" on saved_recipes for select using (auth.uid() = user_id);
create policy "Users can save recipes" on saved_recipes for insert with check (auth.uid() = user_id);
create policy "Users can delete own saved recipes" on saved_recipes for delete using (auth.uid() = user_id);
