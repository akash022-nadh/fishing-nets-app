import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, Package, ArrowLeft, AlertCircle, FileText } from 'lucide-react';
import { productsAPI } from '../utils/api';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';
import Loading from '../components/Loading';
import toast from 'react-hot-toast';
import { formatCurrency, isLowStock, isOutOfStock, getCategoryName } from '../utils/helpers';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await productsAPI.getById(id);
      setProduct(response.data.product);
    } catch (error) {
      toast.error('Failed to fetch product details');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    if (isOutOfStock(product.stock)) {
      toast.error('Product is out of stock');
      return;
    }
    if (quantity > product.stock) {
      toast.error(`Only ${product.stock} items available`);
      return;
    }
    addItem(product, quantity);
    toast.success('Added to cart');
  };

  const handleRequestStock = () => {
    if (!isAuthenticated) {
      toast.error('Please login to request stock');
      navigate('/login');
      return;
    }
    navigate('/stock-requests/new', { state: { product } });
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  if (!product) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/products')}
        className="btn btn-secondary flex items-center space-x-2 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Products</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-96 object-cover"
            />
          ) : (
            <div className="w-full h-96 flex items-center justify-center">
              <Package className="h-32 w-32 text-gray-400" />
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Title and Price */}
          <div>
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
              {isOutOfStock(product.stock) && (
                <span className="badge badge-danger">Out of Stock</span>
              )}
              {isLowStock(product.stock) && (
                <span className="badge badge-warning">Low Stock</span>
              )}
            </div>
            <p className="text-4xl font-bold text-primary-600">
              {formatCurrency(product.price)}
            </p>
          </div>

          {/* Category and Type */}
          <div className="flex items-center space-x-4">
            <span className="badge badge-info">{getCategoryName(product.category)}</span>
            <span className="text-gray-600">{product.type}</span>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Description</h2>
            <p className="text-gray-600">{product.description}</p>
          </div>

          {/* Specifications */}
          {product.size && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Specifications</h2>
              <div className="grid grid-cols-2 gap-4">
                {product.size.length && (
                  <div>
                    <span className="text-sm text-gray-600">Length:</span>
                    <p className="font-medium">{product.size.length} {product.size.unit}</p>
                  </div>
                )}
                {product.size.width && (
                  <div>
                    <span className="text-sm text-gray-600">Width:</span>
                    <p className="font-medium">{product.size.width} {product.size.unit}</p>
                  </div>
                )}
                {product.size.meshSize && (
                  <div>
                    <span className="text-sm text-gray-600">Mesh Size:</span>
                    <p className="font-medium">{product.size.meshSize} {product.size.unit}</p>
                  </div>
                )}
                <div>
                  <span className="text-sm text-gray-600">Material:</span>
                  <p className="font-medium">{product.material}</p>
                </div>
              </div>
            </div>
          )}

          {/* Additional Specifications */}
          {product.specifications && product.specifications.size > 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Additional Details</h2>
              <div className="space-y-2">
                {Array.from(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-gray-600">{key}:</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Stock Info */}
          <div className="card bg-gray-50">
            <div className="flex items-center space-x-2 mb-2">
              <Package className="h-5 w-5 text-gray-600" />
              <span className="font-semibold">Stock Availability</span>
            </div>
            <p className="text-gray-600">
              {isOutOfStock(product.stock) ? (
                'Currently out of stock'
              ) : (
                `${product.stock} units available`
              )}
            </p>
          </div>

          {/* Add to Cart Section */}
          {!isOutOfStock(product.stock) ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="btn btn-secondary px-4"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                    className="input w-20 text-center"
                    min="1"
                    max={product.stock}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="btn btn-secondary px-4"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="btn btn-primary w-full flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Add to Cart</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="card bg-yellow-50 border border-yellow-200">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-yellow-900">Out of Stock</p>
                    <p className="text-sm text-yellow-700">
                      This product is currently unavailable. Submit a stock request to be notified when it's back.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleRequestStock}
                className="btn btn-primary w-full flex items-center justify-center space-x-2"
              >
                <FileText className="h-5 w-5" />
                <span>Request Stock</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
