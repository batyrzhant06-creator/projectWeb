// Initial users data
const initialUsers = [
  {
    id: 1,
    name: "John Anderson",
    email: "john@premiumauto.com",
    role: "General Manager",
    phone: "(555) 123-4567",
    status: "active",
    joinDate: "2020-03-15"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@premiumauto.com",
    role: "Sales Director",
    phone: "(555) 123-4568",
    status: "active",
    joinDate: "2021-06-22"
  },
  {
    id: 3,
    name: "Michael Chen",
    email: "michael@premiumauto.com",
    role: "Service Manager",
    phone: "(555) 123-4569",
    status: "active",
    joinDate: "2019-11-08"
  },
  {
    id: 4,
    name: "Emily Rodriguez",
    email: "emily@premiumauto.com",
    role: "Finance Director",
    phone: "(555) 123-4570",
    status: "inactive",
    joinDate: "2022-01-30"
  }
];

// User Service
class UserService {
  constructor() {
    this.KEY = 'premium_auto_users';
    this.loadUsers();
  }

  loadUsers() {
    const stored = localStorage.getItem(this.KEY);
    if (!stored) {
      this.users = initialUsers;
      this.saveUsers();
    } else {
      this.users = JSON.parse(stored);
    }
  }

  saveUsers() {
    localStorage.setItem(this.KEY, JSON.stringify(this.users));
  }

  getAll() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...this.users]);
      }, 500);
    });
  }

  getById(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = this.users.find(u => u.id === id);
        if (user) {
          resolve(user);
        } else {
          reject(new Error('User not found'));
        }
      }, 500);
    });
  }

  create(userData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = {
          ...userData,
          id: Date.now(),
          joinDate: new Date().toISOString().split('T')[0],
          status: userData.status || 'active'
        };
        
        this.users.unshift(newUser);
        this.saveUsers();
        resolve(newUser);
      }, 500);
    });
  }

  update(id, userData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = this.users.findIndex(u => u.id === id);
        
        if (index === -1) {
          reject(new Error('User not found'));
          return;
        }
        
        this.users[index] = {
          ...this.users[index],
          ...userData,
          id // Ensure ID doesn't change
        };
        
        this.saveUsers();
        resolve(this.users[index]);
      }, 500);
    });
  }

  delete(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = this.users.findIndex(u => u.id === id);
        
        if (index === -1) {
          reject(new Error('User not found'));
          return;
        }
        
        this.users.splice(index, 1);
        this.saveUsers();
        resolve(true);
      }, 500);
    });
  }

  getStats() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const total = this.users.length;
        const active = this.users.filter(u => u.status === 'active').length;
        const roles = [...new Set(this.users.map(u => u.role))];
        
        resolve({
          total,
          active,
          roles: roles.length
        });
      }, 500);
    });
  }
}

// Create instance and export it
const userService = new UserService();
export default userService;