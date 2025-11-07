const supabase = require('../config/supabase');

exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: cartItems, error } = await supabase
      .from('cart')
      .select('*, products(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ cart: cartItems });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch cart' });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;
    const userId = req.user.id;

    if (!product_id) {
      return res.status(400).json({ error: 'Product ID is required' });
    }

    // Check if item already in cart
    const { data: existingItem } = await supabase
      .from('cart')
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', product_id)
      .single();

    if (existingItem) {
      // Update quantity
      const { data: updatedItem, error } = await supabase
        .from('cart')
        .update({ quantity: existingItem.quantity + quantity })
        .eq('id', existingItem.id)
        .select('*, products(*)')
        .single();

      if (error) throw error;
      return res.json({ message: 'Cart updated', item: updatedItem });
    }

    // Add new item
    const { data: newItem, error } = await supabase
      .from('cart')
      .insert([
        {
          user_id: userId,
          product_id,
          quantity,
        },
      ])
      .select('*, products(*)')
      .single();

    if (error) throw error;

    res.status(201).json({ message: 'Item added to cart', item: newItem });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ error: error.message || 'Failed to add item to cart' });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    const userId = req.user.id;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ error: 'Valid quantity is required' });
    }

    const { data: updatedItem, error } = await supabase
      .from('cart')
      .update({ quantity })
      .eq('id', id)
      .eq('user_id', userId)
      .select('*, products(*)')
      .single();

    if (error) throw error;

    if (!updatedItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.json({ message: 'Cart item updated', item: updatedItem });
  } catch (error) {
    console.error('Update cart item error:', error);
    res.status(500).json({ error: error.message || 'Failed to update cart item' });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const { error } = await supabase
      .from('cart')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw error;

    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ error: error.message || 'Failed to remove item from cart' });
  }
};

exports.clearCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const { error } = await supabase
      .from('cart')
      .delete()
      .eq('user_id', userId);

    if (error) throw error;

    res.json({ message: 'Cart cleared' });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ error: error.message || 'Failed to clear cart' });
  }
};

