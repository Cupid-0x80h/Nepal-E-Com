const supabase = require('../config/supabase');

exports.getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    const { data: reviews, error } = await supabase
      .from('reviews')
      .select('*, users(name, email)')
      .eq('product_id', productId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ reviews });
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch reviews' });
  }
};

exports.createReview = async (req, res) => {
  try {
    const { product_id, rating, comment } = req.body;
    const userId = req.user.id;

    if (!product_id || !rating) {
      return res.status(400).json({ error: 'Product ID and rating are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const { data: review, error } = await supabase
      .from('reviews')
      .insert([
        {
          product_id,
          user_id: userId,
          rating,
          comment: comment || null,
        },
      ])
      .select('*, users(name, email)')
      .single();

    if (error) throw error;

    // Update product average rating
    const { data: reviews } = await supabase
      .from('reviews')
      .select('rating')
      .eq('product_id', product_id);

    if (reviews && reviews.length > 0) {
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      await supabase
        .from('products')
        .update({ rating_avg: Math.round(avgRating * 100) / 100 })
        .eq('id', product_id);
    }

    res.status(201).json({ message: 'Review created successfully', review });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ error: error.message || 'Failed to create review' });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.id;

    const { data: review, error } = await supabase
      .from('reviews')
      .select('*, products(id)')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    const updates = {};
    if (rating !== undefined) {
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5' });
      }
      updates.rating = rating;
    }
    if (comment !== undefined) updates.comment = comment;

    const { data: updatedReview, error: updateError } = await supabase
      .from('reviews')
      .update(updates)
      .eq('id', id)
      .select('*, users(name, email)')
      .single();

    if (updateError) throw updateError;

    // Update product average rating
    const { data: reviews } = await supabase
      .from('reviews')
      .select('rating')
      .eq('product_id', review.products.id);

    if (reviews && reviews.length > 0) {
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      await supabase
        .from('products')
        .update({ rating_avg: Math.round(avgRating * 100) / 100 })
        .eq('id', review.products.id);
    }

    res.json({ message: 'Review updated successfully', review: updatedReview });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ error: error.message || 'Failed to update review' });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const { data: review } = await supabase
      .from('reviews')
      .select('product_id')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw error;

    // Update product average rating
    if (review) {
      const { data: reviews } = await supabase
        .from('reviews')
        .select('rating')
        .eq('product_id', review.product_id);

      if (reviews && reviews.length > 0) {
        const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        await supabase
          .from('products')
          .update({ rating_avg: Math.round(avgRating * 100) / 100 })
          .eq('id', review.product_id);
      } else {
        await supabase
          .from('products')
          .update({ rating_avg: 0 })
          .eq('id', review.product_id);
      }
    }

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete review' });
  }
};

