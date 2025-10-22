// src/Components/WishlistButton.jsx
import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

const WishlistButton = ({ package: pkg }) => {
  const [isInWishlist, setIsInWishlist] = useState(false);

  // Check if package is in wishlist on component mount
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setIsInWishlist(wishlist.some(item => item._id === pkg._id));
  }, [pkg._id]);

  const toggleWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    
    if (isInWishlist) {
      // Remove from wishlist
      const updatedWishlist = wishlist.filter(item => item._id !== pkg._id);
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      setIsInWishlist(false);
    } else {
      // Add to wishlist
      const updatedWishlist = [...wishlist, pkg];
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      setIsInWishlist(true);
    }
  };

  return (
    <button
      onClick={toggleWishlist}
      className={`p-2 rounded-full transition-all duration-300 ${
        isInWishlist 
          ? 'bg-red-500 text-white' 
          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
      }`}
      title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart 
        className={`h-5 w-5 ${isInWishlist ? 'fill-current' : ''}`} 
      />
    </button>
  );
};

export default WishlistButton;