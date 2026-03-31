export const API_BASE_URL = 'https://eventpoaapi-production.up.railway.app';

export interface AuthUser {
  id?: number;
  email: string;
  username?: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export const authService = {
  /**
   * Register a new user
   * URL: /api/auth/register/
   */
  register: async (email: string, password: string): Promise<AuthUser> => {
    const response = await fetch(`${API_BASE_URL}/api/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: email, // Django uses email as username in this setup
        email: email,
        password: password
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('[AUTH REGISTER FAILED]:', response.status, response.statusText);
      const errorMessage = errorData.detail || errorData.username?.[0] || errorData.email?.[0] || 'Registration failed';
      throw new Error(errorMessage);
    }
    
    return await response.json();
  },

  /**
   * Login (Get Tokens)
   * URL: /api/auth/login/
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
      throw new Error(errorData.detail || 'Invalid email or password');
    }

    const data: AuthTokens = await response.json();
    
    // Store tokens
    if (data.access && data.refresh) {
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);
      localStorage.setItem('user_email', email);
    }

    return { email };
  },

  /**
   * Refresh Access Token
   * URL: /api/auth/refresh/
   */
  refreshToken: async (): Promise<string | null> => {
    const refresh = localStorage.getItem('refresh_token');
    if (!refresh) return null;

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/refresh/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh })
      });

      if (!response.ok) {
        authService.logout();
        return null;
      }

      const data = await response.json();
      if (data.access) {
        localStorage.setItem('access_token', data.access);
        return data.access;
      }
    } catch (err) {
      console.error('[AUTH REFRESH FAILED]:', err);
      authService.logout();
    }
    return null;
  },

  /**
   * Helper to make authenticated requests
   */
  fetchWithAuth: async (url: string, options: RequestInit = {}): Promise<Response> => {
    let token = localStorage.getItem('access_token');
    
    const headers = {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    let response = await fetch(url, { ...options, headers });

    // If 401, try to refresh token once
    if (response.status === 401) {
      const newToken = await authService.refreshToken();
      if (newToken) {
        const newHeaders = {
          ...options.headers,
          'Authorization': `Bearer ${newToken}`,
          'Content-Type': 'application/json'
        };
        response = await fetch(url, { ...options, headers: newHeaders });
      }
    }

    return response;
  },

  /**
   * Log out current user 
   */
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_email');
    window.location.reload(); // Refresh to clear state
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
