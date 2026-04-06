import { httpClient } from "@/lib/axios/httpClient";
import {
  AuthResponse,
  AppUser,
  ChangePasswordPayload,
  ForgetPasswordPayload,
  ResetPasswordPayload,
  Role,
  SignInPayload,
  SignUpPayload,
  UpdateStudentPayload,
  VerifyEmailPayload,
} from "@/lib/auth/types";

const SIGN_IN_PATH = process.env.NEXT_PUBLIC_AUTH_SIGNIN_PATH ?? "/auth/login";
const SIGN_UP_PATH = process.env.NEXT_PUBLIC_AUTH_SIGNUP_PATH ?? "/auth/regsiter";
const ME_PATH = process.env.NEXT_PUBLIC_AUTH_ME_PATH ?? "/auth/me";
const REFRESH_TOKEN_PATH = process.env.NEXT_PUBLIC_AUTH_REFRESH_TOKEN_PATH ?? "/auth/refresh-token";
const CHANGE_PASSWORD_PATH = process.env.NEXT_PUBLIC_AUTH_CHANGE_PASSWORD_PATH ?? "/auth/change-password";
const SIGN_OUT_PATH = process.env.NEXT_PUBLIC_AUTH_SIGNOUT_PATH ?? "/auth/logout";
const VERIFY_EMAIL_PATH = process.env.NEXT_PUBLIC_AUTH_VERIFY_EMAIL_PATH ?? "/auth/verify-email";
const FORGET_PASSWORD_PATH = process.env.NEXT_PUBLIC_AUTH_FORGET_PASSWORD_PATH ?? "/auth/forget-password";
const RESET_PASSWORD_PATH = process.env.NEXT_PUBLIC_AUTH_RESET_PASSWORD_PATH ?? "/auth/reset-password";
const GOOGLE_PATH = process.env.NEXT_PUBLIC_AUTH_GOOGLE_PATH ?? "/auth/login/google";
const GOOGLE_SUCCESS_PATH = process.env.NEXT_PUBLIC_AUTH_GOOGLE_SUCCESS_PATH ?? "/auth/google/success";
const OAUTH_ERROR_PATH = process.env.NEXT_PUBLIC_AUTH_OAUTH_ERROR_PATH ?? "/auth/oauth/error";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

type ApiEnvelope<T> = {
  success?: boolean;
  message?: string;
  data?: T;
};

function getAbsoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  if (!API_BASE_URL) {
    return path;
  }

  return `${API_BASE_URL.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isAppUser(value: unknown): value is AppUser {
  if (!isObject(value)) {
    return false;
  }

  return typeof value.id === "string" && typeof value.email === "string";
}

function normalizeAuthResponse(payload: unknown): AuthResponse {
  const resolvedPayload = isObject(payload) && "data" in payload
    ? (payload as ApiEnvelope<unknown>).data
    : payload;

  if (isObject(resolvedPayload) && "user" in resolvedPayload && isAppUser(resolvedPayload.user)) {
    const { user, accessToken, refreshToken, session } = resolvedPayload as AuthResponse;
    return { user, accessToken, refreshToken, session };
  }

  if (isAppUser(resolvedPayload)) {
    return { user: resolvedPayload };
  }

  throw new Error("Invalid auth response from server");
}

export async function signInWithEmailAndPassword(payload: SignInPayload): Promise<AppUser> {
  const response = await httpClient.post<unknown, SignInPayload>(SIGN_IN_PATH, payload);
  return normalizeAuthResponse(response).user;
}

export async function signUpWithEmailAndPassword(payload: SignUpPayload): Promise<AppUser> {
  const response = await httpClient.post<unknown, SignUpPayload>(SIGN_UP_PATH, {
    role: Role.STUDENT,
    ...payload,
  });

  return normalizeAuthResponse(response).user;
}

export async function getCurrentUser(): Promise<AppUser> {
  const response = await httpClient.get<unknown>(ME_PATH);
  return normalizeAuthResponse(response).user;
}

export async function refreshToken(): Promise<AuthResponse> {
  const response = await httpClient.post<unknown>(REFRESH_TOKEN_PATH, {});
  return normalizeAuthResponse(response);
}

export async function changePassword(payload: ChangePasswordPayload): Promise<void> {
  await httpClient.post(CHANGE_PASSWORD_PATH, payload);
}

export async function signOut(): Promise<void> {
  await httpClient.post(SIGN_OUT_PATH, {});
}

export async function verifyEmail(payload: VerifyEmailPayload): Promise<void> {
  await httpClient.post(VERIFY_EMAIL_PATH, payload);
}

export async function forgetPassword(payload: ForgetPasswordPayload): Promise<void> {
  await httpClient.post(FORGET_PASSWORD_PATH, payload);
}

export async function resetPassword(payload: ResetPasswordPayload): Promise<void> {
  await httpClient.post(RESET_PASSWORD_PATH, payload);
}

export async function updateStudent(id: string, payload: UpdateStudentPayload): Promise<AppUser> {
  const response = await httpClient.patch<unknown>(`/auth/student/${id}`, payload);
  return normalizeAuthResponse(response).user;
}

export function getGoogleSignInUrl(redirectTo?: string): string {
  const url = new URL(getAbsoluteUrl(GOOGLE_PATH), typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");

  if (redirectTo) {
    url.searchParams.set("redirect", redirectTo);
  }

  return url.toString();
}

export function startGoogleSignIn(redirectTo?: string): void {
  if (typeof window === "undefined") {
    return;
  }

  window.location.href = getGoogleSignInUrl(redirectTo ?? `${window.location.origin}/`);
}

export function getGoogleSuccessUrl(): string {
  return getAbsoluteUrl(GOOGLE_SUCCESS_PATH);
}

export function getOAuthErrorUrl(): string {
  return getAbsoluteUrl(OAUTH_ERROR_PATH);
}
