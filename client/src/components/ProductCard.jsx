import { ShoppingCart, AlertCircle, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency, isLowStock, isOutOfStock } from '../utils/helpers';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addItem } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      return;
    }
    if (isOutOfStock(product.stock)) {
      toast.error('Product is out of stock');
      return;
    }
    addItem(product, 1);
    toast.success('Added to cart');
  };

  return (
    <Link to={`/products/${product._id}`} className="card hover:shadow-lg transition-shadow">
      {/* Image */}
      <div className="relative h-48 mb-4 bg-gray-100 rounded-lg overflow-hidden">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="h-16 w-16 text-gray-400" />
          </div>
        )}
        
        {/* Stock Badge */}
        {isOutOfStock(product.stock) && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
            Out of Stock
          </div>
        )}
        {isLowStock(product.stock) && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-semibold">
            Low Stock
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-sm text-gray-600 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <span className="badge badge-info">{product.type}</span>
          <span className="flex items-center">
            <Package className="h-4 w-4 mr-1" />
            {product.stock} in stock
          </span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold text-primary-600">
            {formatCurrency(product.price)}
          </span>
          
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock(product.stock)}
            className="btn btn-primary flex items-center space-x-1"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
