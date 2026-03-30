export const API_BASE_URL = 'https://eventpoaapi-production.up.railway.app';

export interface AuthUser {
  email: string;
  username?: string;
}

export const authService = {
  /**
   * Register a new user
   */
  register: async (email: string, password: string): Promise<AuthUser> => {
    const response = await fetch(`${API_BASE_URL}/api/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: email, // Django requires username, map email to it
        email: email,
        password: password
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('[AUTH REGISTER FAILED]:', response.status, response.statusText);
      console.error('[AUTH REGISTER RESPONSE]:', errorData);
      const errorMessage = errorData.detail || errorData.username?.[0] || errorData.email?.[0] || 'Registration failed';
      throw new Error(errorMessage);
    }
    
    return await response.json();
  },

  /**
   * Login and get JWT tokens
   */
  login: async (email: string, password: string): Promise<AuthUser> => {
    const response = await fetch(`${API_BASE_URL}/api/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: email,
        password: password
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('[AUTH LOGIN FAILED]:', response.status, response.statusText);
      console.error('[AUTH LOGIN RESPONSE]:', errorData);
      throw new Error(errorData.detail || 'Invalid email or password');
    }

    const data = await response.json();
    
    // Store tokens
    if (data.access && data.refresh) {
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);
      localStorage.setItem('user_email', email); // simple session persistance
    }

    return { email };
  },

  /**
   * Log out current user clear local storage
   */
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_email');
  },

  /**
   * Restore logged in user from localStorage
   */
  getCurrentUser: (): AuthUser | null => {
    const token = localStorage.getItem('access_token');
    const email = localStorage.getItem('user_email');
    if (token && email) {
      return { email };
    }
    return null;
  }
};
