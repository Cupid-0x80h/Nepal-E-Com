const supabase = require('../config/supabase');

exports.getWishlist = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: wishlistItems, error } = await supabase
      .from('wishlist')
      .select('*, products(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ wishlist: wishlistItems });
  } catch (error) {
    console.error('Get wishlist error:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch wishlist' });
  }
};

exports.addToWishlist = async (req, res) => {
  try {
    const { product_id } = req.body;
    const userId = req.user.id;

    if (!product_id) {
      return res.status(400).json({ error: 'Product ID is required' });
    }

    // Check if already in wishlist
    const { data: existingItem } = await supabase
      .from('wishlist')
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', product_id)
      .single();

    if (existingItem) {
      return res.status(400).json({ error: 'Product already in wishlist' });
    }

    const { data: newItem, error } = await supabase
      .from('wishlist')
      .insert([
        {
          user_id: userId,
          product_id,
        },
      ])
      .select('*, products(*)')
      .single();

    if (error) throw error;

    res.status(201).json({ message: 'Product added to wishlist', item: newItem });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    res.status(500).json({ error: error.message || 'Failed to add product to wishlist' });
  }
};

exports.removeFromWishlist = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const { error } = await supabase
      .from('wishlist')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw error;

    res.json({ message: 'Product removed from wishlist' });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    res.status(500).json({ error: error.message || 'Failed to remove product from wishlist' });
  }
};

