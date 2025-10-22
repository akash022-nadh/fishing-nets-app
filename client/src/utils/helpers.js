// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Format date with time
export const formatDateTime = (date) => {
  return new Date(date).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Get status badge color
export const getStatusColor = (status) => {
  const colors = {
    pending: 'badge-warning',
    confirmed: 'badge-info',
    processing: 'badge-info',
    ready: 'badge-success',
    completed: 'badge-success',
    cancelled: 'badge-danger',
    paid: 'badge-success',
    failed: 'badge-danger',
    refunded: 'badge-warning',
    reviewing: 'badge-info',
    available: 'badge-success',
    unavailable: 'badge-danger',
    fulfilled: 'badge-success',
  };
  return colors[status] || 'badge-info';
};

// Validate email
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate phone
export const isValidPhone = (phone) => {
  const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return re.test(phone);
};

// Truncate text
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

// Get category display name
export const getCategoryName = (category) => {
  const names = {
    'fishing-net': 'Fishing Nets',
    'accessories': 'Accessories',
    'ropes': 'Ropes',
    'floats': 'Floats',
    'weights': 'Weights',
    'repair-kits': 'Repair Kits',
    'other': 'Other',
  };
  return names[category] || category;
};

// Check if product is low stock
export const isLowStock = (stock) => {
  return stock > 0 && stock < 10;
};

// Check if product is out of stock
export const isOutOfStock = (stock) => {
  return stock === 0;
};
