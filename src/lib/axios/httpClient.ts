import axios, { AxiosError, AxiosRequestConfig } from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export class HttpError extends Error {
  status?: number;
  details?: unknown;

  constructor(message: string, status?: number, details?: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.details = details;
  }
}

type ApiErrorShape = {
  message?: string;
  error?: string;
  errors?: Array<{ message?: string }>;
};

function normalizeError(error: unknown): HttpError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorShape>;
    const status = axiosError.response?.status;
    const payload = axiosError.response?.data;

    const message =
      payload?.message ||
      payload?.error ||
      payload?.errors?.[0]?.message ||
      axiosError.message ||
      "Request failed";

    return new HttpError(message, status, payload);
  }

  if (error instanceof Error) {
    return new HttpError(error.message);
  }

  return new HttpError("Unexpected request error");
}

const instance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

function withAuth(config?: AxiosRequestConfig, token?: string): AxiosRequestConfig {
  if (!token) {
    return config ?? {};
  }

  return {
    ...config,
    headers: {
      ...(config?.headers ?? {}),
      Authorization: `Bearer ${token}`,
    },
  };
}

async function get<TData>(url: string, config?: AxiosRequestConfig, token?: string): Promise<TData> {
  try {
    const response = await instance.get<TData>(url, withAuth(config, token));
    return response.data;
  } catch (error) {
    throw normalizeError(error);
  }
}

async function post<TData, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
  token?: string
): Promise<TData> {
  try {
    const response = await instance.post<TData>(url, body, withAuth(config, token));
    return response.data;
  } catch (error) {
    throw normalizeError(error);
  }
}

async function put<TData, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
  token?: string
): Promise<TData> {
  try {
    const response = await instance.put<TData>(url, body, withAuth(config, token));
    return response.data;
  } catch (error) {
    throw normalizeError(error);
  }
}

async function patch<TData, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
  token?: string
): Promise<TData> {
  try {
    const response = await instance.patch<TData>(url, body, withAuth(config, token));
    return response.data;
  } catch (error) {
    throw normalizeError(error);
  }
}

async function remove<TData>(url: string, config?: AxiosRequestConfig, token?: string): Promise<TData> {
  try {
    const response = await instance.delete<TData>(url, withAuth(config, token));
    return response.data;
  } catch (error) {
    throw normalizeError(error);
  }
}

export const httpClient = {
  get,
  post,
  put,
  patch,
  delete: remove,
};
