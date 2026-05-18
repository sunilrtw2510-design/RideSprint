// Simple user management service using localStorage
export const userService = {
  // Register a new user
  register: (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('ridesprint_users') || '[]');

    // Check if user already exists
    if (users.find(user => user.email === email)) {
      throw new Error('User already exists with this email');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In a real app, this would be hashed
      registeredAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('ridesprint_users', JSON.stringify(users));

    // Set current user session
    localStorage.setItem('ridesprint_current_user', JSON.stringify({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    }));

    return newUser;
  },

  // Login user
  login: (email, password) => {
    const users = JSON.parse(localStorage.getItem('ridesprint_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Set current user session
    localStorage.setItem('ridesprint_current_user', JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email
    }));

    return user;
  },

  // Check if user is logged in
  getCurrentUser: () => {
    const user = localStorage.getItem('ridesprint_current_user');
    return user ? JSON.parse(user) : null;
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('ridesprint_current_user');
  },

  // Update user profile
  updateUser: (userId, updatedData) => {
    const users = JSON.parse(localStorage.getItem('ridesprint_users') || '[]');
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      throw new Error('User not found');
    }

    // Update the main users list
    users[userIndex] = { ...users[userIndex], ...updatedData };
    localStorage.setItem('ridesprint_users', JSON.stringify(users));

    // Update the current session
    const currentUser = JSON.parse(localStorage.getItem('ridesprint_current_user') || '{}');
    if (currentUser.id === userId) {
      const updatedSession = {
        ...currentUser,
        name: updatedData.name || currentUser.name,
        email: updatedData.email || currentUser.email
      };
      localStorage.setItem('ridesprint_current_user', JSON.stringify(updatedSession));
    }

    return users[userIndex];
  },

  // Reset password for an existing user
  resetPassword: (email, newPassword) => {
    const users = JSON.parse(localStorage.getItem('ridesprint_users') || '[]');
    const index = users.findIndex(user => user.email === email);

    if (index === -1) {
      throw new Error('Email not registered');
    }

    users[index].password = newPassword;
    localStorage.setItem('ridesprint_users', JSON.stringify(users));
    return users[index];
  },

  // Check if email is registered
  isEmailRegistered: (email) => {
    const users = JSON.parse(localStorage.getItem('ridesprint_users') || '[]');
    return users.some(user => user.email === email);
  }
};