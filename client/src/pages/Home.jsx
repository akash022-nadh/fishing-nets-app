import { Link } from 'react-router-dom';
import { ShoppingBag, Package, Clock, Shield, ArrowRight } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Package,
      title: 'Wide Selection',
      description: 'Browse through our extensive collection of fishing nets and accessories',
    },
    {
      icon: Clock,
      title: 'Real-time Stock',
      description: 'Always know what\'s available with our live inventory updates',
    },
    {
      icon: ShoppingBag,
      title: 'Easy Ordering',
      description: 'Simple and secure online booking and ordering system',
    },
    {
      icon: Shield,
      title: 'Quality Guaranteed',
      description: 'All products are tested and certified for durability',
    },
  ];

  const categories = [
    {
      name: 'Fishing Nets',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500',
      link: '/products?category=fishing-net',
    },
    {
      name: 'Accessories',
      image: 'https://images.unsplash.com/photo-1563291074-2bf8677ac0e5?w=500',
      link: '/products?category=accessories',
    },
    {
      name: 'Ropes & Floats',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500',
      link: '/products?category=ropes',
    },
    {
      name: 'Repair Kits',
      image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=500',
      link: '/products?category=repair-kits',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Quality Fishing Nets & Accessories
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Your trusted source for professional fishing equipment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 text-lg">
                Browse Products
              </Link>
              <Link to="/register" className="btn bg-primary-700 text-white hover:bg-primary-800 px-8 py-3 text-lg">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="group relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6 w-full">
                    <h3 className="text-white text-xl font-bold mb-2">{category.name}</h3>
                    <div className="flex items-center text-white">
                      <span className="text-sm">Explore</span>
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Submit a stock request and we'll notify you when it's available
          </p>
          <Link to="/stock-requests" className="btn bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 text-lg">
            Request Stock
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
