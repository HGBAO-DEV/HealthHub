import axios, { AxiosInstance, AxiosError } from 'axios';
import { ApiResponse, PaginatedResponse } from '../types';

class ApiClient {
  private client: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string = process.env.REACT_APP_API_URL || 'http://localhost:5000/api') {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add token
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Response interceptor to handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // GET request
  async get<T = any>(endpoint: string, params?: any): Promise<T> {
    try {
      const response = await this.client.get<ApiResponse<T>>(endpoint, {
        params,
      });
      return (response.data.data || response.data) as T;
    } catch (error) {
      throw error;
    }
  }

  // POST request
  async post<T = any>(endpoint: string, data?: any): Promise<T> {
    try {
      const response = await this.client.post<ApiResponse<T>>(endpoint, data);
      return (response.data.data || response.data) as T;
    } catch (error) {
      throw error;
    }
  }

  // PUT request
  async put<T = any>(endpoint: string, data?: any): Promise<T> {
    try {
      const response = await this.client.put<ApiResponse<T>>(endpoint, data);
      return (response.data.data || response.data) as T;
    } catch (error) {
      throw error;
    }
  }

  // PATCH request
  async patch<T = any>(endpoint: string, data?: any): Promise<T> {
    try {
      const response = await this.client.patch<ApiResponse<T>>(endpoint, data);
      return (response.data.data || response.data) as T;
    } catch (error) {
      throw error;
    }
  }

  // DELETE request
  async delete<T = any>(endpoint: string): Promise<T> {
    try {
      const response = await this.client.delete<ApiResponse<T>>(endpoint);
      return (response.data.data || response.data) as T;
    } catch (error) {
      throw error;
    }
  }

  // Get paginated data
  async getPaginated<T = any>(
    endpoint: string,
    page: number = 1,
    pageSize: number = 10,
    filters?: any
  ): Promise<PaginatedResponse<T>> {
    try {
      const response = await this.client.get<PaginatedResponse<T>>(endpoint, {
        params: {
          page,
          pageSize,
          ...filters,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Set base URL (for dynamic environment)
  setBaseURL(baseURL: string) {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // Get authorization header
  getAuthHeader(): string | null {
    return localStorage.getItem('authToken');
  }

  // Set authorization header
  setAuthHeader(token: string) {
    localStorage.setItem('authToken', token);
  }

  // Clear authorization
  clearAuth() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }
}

export default new ApiClient();
