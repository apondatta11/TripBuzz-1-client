// src/pages/Wishlist.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Heart, Trash2, MapPin, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishlist(savedWishlist);
  }, []);

  const removeFromWishlist = (packageId) => {
    const updatedWishlist = wishlist.filter(item => item._id !== packageId);
    setWishlist(updatedWishlist);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
  };

  const clearWishlist = () => {
    setWishlist([]);
    localStorage.setItem('wishlist', '[]');
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Wishlist</h1>
          <p className="text-muted-foreground mt-2">
            {wishlist.length} package{wishlist.length !== 1 ? 's' : ''} saved for later
          </p>
        </div>
        
        {wishlist.length > 0 && (
          <Button
            onClick={clearWishlist}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">
            Start adding packages you're interested in!
          </p>
          <Link to="/allpackages" className="btn btn-primary">
            Browse Packages
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((pkg) => (
            <div key={pkg._id} className="bg-card border border-border rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative">
                <img
                  src={pkg.image}
                  alt={pkg.tourName}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                  onClick={() => removeFromWishlist(pkg._id)}
                  className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg"
                  title="Remove from wishlist"
                >
                  <Heart className="h-4 w-4 fill-current" />
                </button>
                <div className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                  ৳{parseInt(pkg.price).toLocaleString()}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2">{pkg.tourName}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{pkg.destination}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{pkg.duration}</span>
                  </div>
                  {pkg.departureDate && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(pkg.departureDate).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Link 
                    to={`/packages/${pkg._id}`}
                    className="flex-1 btn btn-outline text-center text-sm py-2"
                  >
                    View Details
                  </Link>
                  <Link 
                    to={`/bookings/${pkg._id}`}
                    className="flex-1 btn btn-primary text-center text-sm py-2"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;