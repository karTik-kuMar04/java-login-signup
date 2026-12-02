import axios from "axios";

type LoginCredentials = {
  email: string;
  password: string;
};

type RegisterCredentials = LoginCredentials & {
  name: string;
};

type AuthResult = {
  message?: string;
};

type AuthErrorResponse = {
  message?: string;
  errors?: Partial<Record<keyof RegisterCredentials, string>>;
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 15_000,
});

async function postAuth(path: string, credentials: LoginCredentials | RegisterCredentials) {
  if (!api.defaults.baseURL) {
    throw new Error("Set NEXT_PUBLIC_API_BASE_URL to connect to the authentication server.");
  }

  const { data } = await api.post<AuthResult>(path, credentials);
  return data;
}

export function login(credentials: LoginCredentials) {
  return postAuth("/api/users/login", credentials);
}

export function registerAccount(credentials: RegisterCredentials) {
  return postAuth("/api/users/lregister", credentials);
}

export function getAuthError(error: unknown) {
  if (!axios.isAxiosError<AuthErrorResponse>(error)) {
    return {
      message: error instanceof Error ? error.message : "Something went wrong. Try again.",
    };
  }

  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return { message: "The request timed out. Try again." };
  }

  const response = error.response;
  if (!response) {
    return { message: "Couldn’t reach the authentication server. Try again." };
  }

  return {
    status: response.status,
    message: typeof response.data?.message === "string" && response.data.message
      ? response.data.message
      : "Something went wrong. Try again.",
    fields: response.data?.errors,
  };
}
