import bcrypt from "bcryptjs";
import jwt, { type SignOptions } from "jsonwebtoken";
import { prisma } from "@taskflow/db";
import type { AuthUser, LoginInput, SignupInput } from "@taskflow/shared";
import { env } from "../../config/env";
import { AppError } from "../../middleware/errorHandler";

const BCRYPT_ROUNDS = 12;

const userSelect = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
  updatedAt: true,
} as const;

function toAuthUser(user: {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

export function signAuthToken(userId: string): string {
  const options: SignOptions = {
    subject: userId,
    expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
  };
  return jwt.sign({}, env.JWT_SECRET, options);
}

export async function signupUser(
  input: SignupInput
): Promise<{ user: AuthUser; token: string }> {
  const existing = await prisma.user.findUnique({
    where: { email: input.email },
    select: { id: true },
  });

  if (existing) {
    throw new AppError(
      "An account with this email already exists",
      409,
      "EMAIL_ALREADY_EXISTS"
    );
  }

  const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);

  const created = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
    },
    select: userSelect,
  });

  const user = toAuthUser(created);
  const token = signAuthToken(user.id);

  return { user, token };
}

export async function loginUser(
  input: LoginInput
): Promise<{ user: AuthUser; token: string }> {
  const found = await prisma.user.findUnique({
    where: { email: input.email },
    select: {
      ...userSelect,
      passwordHash: true,
    },
  });

  if (!found) {
    throw new AppError(
      "Invalid email or password",
      401,
      "INVALID_CREDENTIALS"
    );
  }

  const isValid = await bcrypt.compare(input.password, found.passwordHash);
  if (!isValid) {
    throw new AppError(
      "Invalid email or password",
      401,
      "INVALID_CREDENTIALS"
    );
  }

  const user = toAuthUser(found);
  const token = signAuthToken(user.id);

  return { user, token };
}

export async function getAuthenticatedUser(userId: string): Promise<AuthUser> {
  const found = await prisma.user.findUnique({
    where: { id: userId },
    select: userSelect,
  });

  if (!found) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED");
  }

  return toAuthUser(found);
}
