const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: any[];
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = localStorage.getItem('token');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      credentials: 'include',
      ...options,
    };

    try {
      const url = `${this.baseURL}${endpoint}`;
      console.log(`[API] Requesting: ${url}`, { method: options.method || 'GET' });
      
      const response = await fetch(url, config);
      
      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      let data;
      
      if (contentType?.includes('application/json')) {
        data = await response.json();
        console.log(`[API] Response from ${endpoint}:`, data);
      } else {
        const text = await response.text();
        console.error('[API] Non-JSON response:', text);
        throw new Error(`Server returned non-JSON response: ${response.status} - ${text.substring(0, 100)}`);
      }

      if (!response.ok) {
        throw new Error(data.message || `Request failed with status ${response.status}`);
      }

      return data;
    } catch (error: any) {
      // Handle network errors
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        console.error('[API] Network error - is the backend server running?', error);
        throw new Error('Cannot connect to server. Please ensure the backend is running on ' + this.baseURL);
      }
      console.error('[API] Error:', error);
      throw error;
    }
  }

  // Auth endpoints
  async register(name: string, email: string, password: string) {
    return this.request<{
      user: { id: string; name: string; email: string; role: string };
      token: string;
    }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  }

  async login(email: string, password: string) {
    return this.request<{
      user: { id: string; name: string; email: string; role: string };
      token: string;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  async getCurrentUser() {
    return this.request<{
      user: { id: string; name: string; email: string; role: string };
    }>('/auth/me');
  }

  // Product endpoints
  async getProducts(params?: {
    search?: string;
    category?: string;
    page?: number;
    limit?: number;
  }) {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append('search', params.search);
    if (params?.category) queryParams.append('category', params.category);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    return this.request<{
      products: any[];
      pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
      };
    }>(`/products${query ? `?${query}` : ''}`);
  }

  // Preference endpoints
  async getPreferences() {
    return this.request<{
      preferences: any;
    }>('/preferences');
  }

  async addProductToSelections(productId: string, productName: string, savings: number) {
    return this.request<{
      preferences: any;
    }>('/preferences/products', {
      method: 'POST',
      body: JSON.stringify({ productId, productName, savings }),
    });
  }

  async removeProductFromSelections(productId: string) {
    return this.request<{
      preferences: any;
    }>(`/preferences/products/${productId}`, {
      method: 'DELETE',
    });
  }

  async addSearchToHistory(query: string) {
    return this.request('/preferences/search', {
      method: 'POST',
      body: JSON.stringify({ query }),
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

