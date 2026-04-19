import { supabase } from '../lib/supabase';

/**
 * Supabase Data Service for Random Diner App
 * Handles persistence using real-time cloud database.
 */

const db = {
  // --- AUTH HELPER ---
  getCurrentUser: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },

  // --- PANTRY METHODS ---
  getPantry: async () => {
    const user = await db.getCurrentUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('pantry_items')
      .select('name')
      .eq('user_id', user.id);

    if (error) {
      console.error('Error fetching pantry:', error);
      return [];
    }
    return data.map(item => item.name);
  },

  savePantry: async (newArsenal) => {
    const user = await db.getCurrentUser();
    if (!user) return;

    // Supabase strategy: Delete all current user's items and re-insert 
    // (Simplest way to sync a tagging-style cloud list)
    await supabase.from('pantry_items').delete().eq('user_id', user.id);

    if (newArsenal.length === 0) return;

    const itemsToInsert = newArsenal.map(name => ({
      user_id: user.id,
      name: name,
      category: 'staple' // Default for now
    }));

    const { error } = await supabase.from('pantry_items').insert(itemsToInsert);
    if (error) console.error('Error saving pantry:', error);
  },

  // --- RECIPE METHODS ---
  getSavedRecipes: async () => {
    const user = await db.getCurrentUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('saved_recipes')
      .select(`
        id,
        user_rating,
        saved_at,
        recipes (*)
      `)
      .eq('user_id', user.id)
      .order('saved_at', { ascending: false });

    if (error) {
      console.error('Error fetching saved recipes:', error);
      return [];
    }

    // Flatten the result to match the old UI structure
    return data.map(sr => ({
      id: sr.recipes.id,
      saved_id: sr.id,
      name: sr.recipes.dish_name,
      rating: sr.user_rating,
      tags: sr.recipes.tags || [],
      weirdness: sr.recipes.weirdness_score,
      image: sr.recipes.image_url,
      created_at: sr.saved_at
    }));
  },

  saveRecipe: async (recipeData) => {
    const user = await db.getCurrentUser();
    if (!user) return null;

    // 1. Check if recipe exists or create new master recipe entry
    // (For now, we'll create a new one each time to ensure uniqueness 
    // or we could search by name)
    const { data: recipe, error: rError } = await supabase
      .from('recipes')
      .insert({
        dish_name: recipeData.name,
        image_url: recipeData.image,
        weirdness_score: recipeData.weirdness,
        tags: recipeData.tags,
        difficulty: recipeData.difficulty || 'Medium'
      })
      .select()
      .single();

    if (rError) {
      console.error('Error creating recipe:', rError);
      return null;
    }

    // 2. Link it to user in saved_recipes
    const { data: saved, error: sError } = await supabase
      .from('saved_recipes')
      .insert({
        user_id: user.id,
        recipe_id: recipe.id,
        user_rating: recipeData.rating || 4
      })
      .select()
      .single();

    if (sError) console.error('Error saving recipe link:', sError);
    return saved;
  },

  deleteRecipe: async (savedRecipeId) => {
    const { error } = await supabase
      .from('saved_recipes')
      .delete()
      .eq('id', savedRecipeId);

    if (error) console.error('Error deleting saved recipe:', error);
  }
};

export default db;
