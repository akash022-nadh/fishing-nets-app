const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const sampleProducts = [
  {
    name: 'Professional Gill Net - Large',
    description: 'High-quality monofilament gill net perfect for commercial fishing. Durable and efficient for catching various fish species.',
    category: 'fishing-net',
    type: 'Gill Net',
    size: { length: 100, width: 3, meshSize: 5, unit: 'meters' },
    material: 'Monofilament Nylon',
    price: 15000,
    stock: 25,
    images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500'],
    specifications: new Map([
      ['Breaking Strength', '50kg'],
      ['Color', 'Transparent'],
      ['Weight', '15kg'],
    ]),
  },
  {
    name: 'Cast Net - Medium',
    description: 'Easy-to-use cast net ideal for catching bait fish and small species. Lightweight and portable.',
    category: 'fishing-net',
    type: 'Cast Net',
    size: { length: 4, width: 4, meshSize: 1.5, unit: 'meters' },
    material: 'Braided Nylon',
    price: 3500,
    stock: 40,
    images: ['https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500'],
    specifications: new Map([
      ['Radius', '4 meters'],
      ['Mesh Type', 'Square'],
      ['Weight', '2kg'],
    ]),
  },
  {
    name: 'Trawl Net - Industrial',
    description: 'Heavy-duty trawl net designed for deep-sea fishing operations. Reinforced construction for maximum durability.',
    category: 'fishing-net',
    type: 'Trawl Net',
    size: { length: 50, width: 20, meshSize: 10, unit: 'meters' },
    material: 'Polyethylene',
    price: 45000,
    stock: 8,
    images: ['https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=500'],
    specifications: new Map([
      ['Capacity', 'Large'],
      ['Depth Rating', '200m'],
      ['Weight', '80kg'],
    ]),
  },
  {
    name: 'Seine Net - Coastal',
    description: 'Versatile seine net suitable for beach and coastal fishing. Easy to deploy and retrieve.',
    category: 'fishing-net',
    type: 'Seine Net',
    size: { length: 30, width: 5, meshSize: 3, unit: 'meters' },
    material: 'Nylon',
    price: 12000,
    stock: 15,
    images: ['https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=500'],
    specifications: new Map([
      ['Float Line', 'Included'],
      ['Lead Line', 'Included'],
      ['Weight', '25kg'],
    ]),
  },
  {
    name: 'Fishing Net Floats - Pack of 100',
    description: 'Durable foam floats for fishing nets. UV resistant and long-lasting.',
    category: 'floats',
    type: 'Net Floats',
    size: { length: 0.1, width: 0.1, unit: 'meters' },
    material: 'EVA Foam',
    price: 1200,
    stock: 150,
    images: ['https://images.unsplash.com/photo-1563291074-2bf8677ac0e5?w=500'],
    specifications: new Map([
      ['Quantity', '100 pieces'],
      ['Buoyancy', 'High'],
      ['Color', 'Orange'],
    ]),
  },
  {
    name: 'Lead Weights - 5kg Pack',
    description: 'Premium lead weights for net sinkers. Ensures proper net deployment.',
    category: 'weights',
    type: 'Lead Weights',
    size: { unit: 'kg' },
    material: 'Lead',
    price: 800,
    stock: 200,
    images: ['https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=500'],
    specifications: new Map([
      ['Weight', '5kg'],
      ['Shape', 'Cylindrical'],
      ['Coating', 'Rust-resistant'],
    ]),
  },
  {
    name: 'Nylon Fishing Rope - 100m',
    description: 'Strong and durable nylon rope for various fishing applications.',
    category: 'ropes',
    type: 'Fishing Rope',
    size: { length: 100, unit: 'meters' },
    material: 'Nylon',
    price: 2500,
    stock: 80,
    images: ['https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500'],
    specifications: new Map([
      ['Diameter', '10mm'],
      ['Breaking Strength', '500kg'],
      ['Color', 'Blue'],
    ]),
  },
  {
    name: 'Net Repair Kit',
    description: 'Complete kit for repairing fishing nets. Includes needles, thread, and instructions.',
    category: 'repair-kits',
    type: 'Repair Kit',
    size: { unit: 'kit' },
    material: 'Various',
    price: 1500,
    stock: 60,
    images: ['https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=500'],
    specifications: new Map([
      ['Needles', '5 pieces'],
      ['Thread Length', '50m'],
      ['Includes', 'Instruction manual'],
    ]),
  },
  {
    name: 'Mesh Net - Small',
    description: 'Fine mesh net perfect for catching small fish and shrimp.',
    category: 'fishing-net',
    type: 'Mesh Net',
    size: { length: 10, width: 2, meshSize: 0.5, unit: 'meters' },
    material: 'Polyester',
    price: 4500,
    stock: 35,
    images: ['https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500'],
    specifications: new Map([
      ['Mesh Size', '5mm'],
      ['Usage', 'Shrimp/Small fish'],
      ['Weight', '3kg'],
    ]),
  },
  {
    name: 'Fishing Net Storage Bag',
    description: 'Large waterproof bag for storing and transporting fishing nets.',
    category: 'accessories',
    type: 'Storage Bag',
    size: { length: 1, width: 0.5, unit: 'meters' },
    material: 'Waterproof Canvas',
    price: 800,
    stock: 45,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'],
    specifications: new Map([
      ['Capacity', '50L'],
      ['Waterproof', 'Yes'],
      ['Handles', 'Reinforced'],
    ]),
  },
  {
    name: 'Professional Trammel Net',
    description: 'Three-layered trammel net for efficient fishing. Ideal for catching flatfish and crustaceans.',
    category: 'fishing-net',
    type: 'Trammel Net',
    size: { length: 40, width: 2, meshSize: 8, unit: 'meters' },
    material: 'Monofilament',
    price: 18000,
    stock: 12,
    images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500'],
    specifications: new Map([
      ['Layers', '3'],
      ['Target Species', 'Flatfish, Crabs'],
      ['Weight', '20kg'],
    ]),
  },
  {
    name: 'Dip Net - Handheld',
    description: 'Sturdy handheld dip net for landing fish. Telescopic handle for easy storage.',
    category: 'fishing-net',
    type: 'Dip Net',
    size: { length: 1.5, width: 0.5, meshSize: 1, unit: 'meters' },
    material: 'Aluminum Frame with Nylon Net',
    price: 1200,
    stock: 70,
    images: ['https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=500'],
    specifications: new Map([
      ['Handle Length', '1.5m telescopic'],
      ['Hoop Diameter', '50cm'],
      ['Weight', '0.8kg'],
    ]),
  },
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fishing-net-shop', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('📦 Connected to MongoDB');

    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@fishingshop.com',
      password: 'admin123',
      phone: '+1234567890',
      role: 'admin',
      address: {
        street: '123 Harbor Street',
        city: 'Coastal City',
        state: 'CA',
        zipCode: '12345',
        country: 'USA',
      },
    });

    console.log('👤 Created admin user');

    // Create sample customer
    const customer = await User.create({
      name: 'John Fisherman',
      email: 'john@example.com',
      password: 'password123',
      phone: '+1234567891',
      role: 'customer',
      address: {
        street: '456 Ocean Drive',
        city: 'Seaside Town',
        state: 'CA',
        zipCode: '12346',
        country: 'USA',
      },
    });

    console.log('👤 Created sample customer');

    // Create products
    await Product.insertMany(sampleProducts);
    console.log(`🎣 Created ${sampleProducts.length} sample products`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 Login credentials:');
    console.log('Admin - Email: admin@fishingshop.com, Password: admin123');
    console.log('Customer - Email: john@example.com, Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
