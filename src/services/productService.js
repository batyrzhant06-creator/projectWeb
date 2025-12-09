// Initial products data
const initialProducts = [
  {
    id: 1,
    name: "Mercedes-Benz S-Class",
    price: 94250,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2",
    category: "sedan",
    features: ["3.0L Turbo V6 Engine", "9-Speed Automatic", "5 Seats", "Premium Safety Package"],
    status: "available",
    createdAt: "2023-11-01"
  },
  {
    id: 2,
    name: "Porsche 911 Carrera",
    price: 101200,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e",
    category: "sports",
    features: ["3.0L Twin-Turbo Engine", "8-Speed PDK Transmission", "4 Seats", "0-60 in 3.5s"],
    status: "available",
    createdAt: "2023-11-05"
  },
  {
    id: 3,
    name: "Tesla Model S",
    price: 89990,
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b",
    category: "electric",
    features: ["Dual Motor AWD", "405 Mile Range", "5 Seats", "0-60 in 2.3s"],
    status: "available",
    createdAt: "2023-10-28"
  }
];

// Product Service
class ProductService {
  constructor() {
    this.KEY = 'premium_auto_products';
    this.loadProducts();
  }

  loadProducts() {
    const stored = localStorage.getItem(this.KEY);
    if (!stored) {
      this.products = initialProducts;
      this.saveProducts();
    } else {
      this.products = JSON.parse(stored);
    }
  }

  saveProducts() {
    localStorage.setItem(this.KEY, JSON.stringify(this.products));
  }

  getAll() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...this.products]);
      }, 500);
    });
  }

  getById(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const product = this.products.find(p => p.id === id);
        if (product) {
          resolve(product);
        } else {
          reject(new Error('Product not found'));
        }
      }, 500);
    });
  }

  create(productData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newProduct = {
          ...productData,
          id: Date.now(),
          createdAt: new Date().toISOString().split('T')[0]
        };
        
        this.products.unshift(newProduct);
        this.saveProducts();
        resolve(newProduct);
      }, 500);
    });
  }

  update(id, productData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = this.products.findIndex(p => p.id === id);
        
        if (index === -1) {
          reject(new Error('Product not found'));
          return;
        }
        
        this.products[index] = {
          ...this.products[index],
          ...productData,
          id // Ensure ID doesn't change
        };
        
        this.saveProducts();
        resolve(this.products[index]);
      }, 500);
    });
  }

  delete(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = this.products.findIndex(p => p.id === id);
        
        if (index === -1) {
          reject(new Error('Product not found'));
          return;
        }
        
        this.products.splice(index, 1);
        this.saveProducts();
        resolve(true);
      }, 500);
    });
  }

  getStats() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const total = this.products.length;
        const available = this.products.filter(p => p.status === 'available').length;
        const categories = [...new Set(this.products.map(p => p.category))];
        const totalValue = this.products.reduce((sum, p) => sum + p.price, 0);
        
        resolve({
          total,
          available,
          categories: categories.length,
          totalValue
        });
      }, 500);
    });
  }
}

// Create instance and export it
const productService = new ProductService();
export default productService;