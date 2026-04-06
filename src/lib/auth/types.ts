export enum Role {
  STUDENT = "STUDENT",
  INSTRUCTOR = "INSTRUCTOR",
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
}

export enum UserStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  DELETED = "DELETED",
  BLOCKED = "BLOCKED",
}

export enum Gender {
  MALE = "MALE",
  FEMALE = "Female",
}

export type AppUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  needsPasswordReset: boolean;
  isdeleted: boolean;
  deletedAt: string | null;
  emailVerified: boolean;
  image: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AuthSession = {
  id: string;
  expiresAt: string;
  token: string;
  createdAt: string;
  updatedAt: string;
  ipAddress?: string | null;
  userAgent?: string | null;
  userId: string;
};

export type AuthAccount = {
  id: string;
  accountId: string;
  providerId: string;
  userId: string;
  accessToken?: string | null;
  refreshToken?: string | null;
  idToken?: string | null;
  accessTokenExpiresAt?: string | null;
  refreshTokenExpiresAt?: string | null;
  scope?: string | null;
  password?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type VerificationRecord = {
  id: string;
  identifier: string;
  value: string;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
};

export type AuthResponse = {
  user: AppUser;
  accessToken?: string;
  refreshToken?: string;
  session?: AuthSession;
};

export type SignInPayload = {
  email: string;
  password: string;
};

export type SignUpPayload = {
  name: string;
  email: string;
  password: string;
  role?: Role;
};

export type UpdateStudentPayload = Partial<{
  name: string;
  email: string;
  image: string;
  gender: Gender;
}>;

export type ChangePasswordPayload = {
  oldPassword: string;
  newPassword: string;
};

export type VerifyEmailPayload = {
  email: string;
  otp: string;
};

export type ForgetPasswordPayload = {
  email: string;
};

export type ResetPasswordPayload = {
  email: string;
  otp: string;
  newPassword: string;
};
