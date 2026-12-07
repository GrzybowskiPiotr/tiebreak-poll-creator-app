import type {AuthError, ErrorConfig} from "./../../../../lib/types";

export function mapRegisterError(error: AuthError): ErrorConfig {
  const errorConfig: ErrorConfig = {
    variant: "generic",
    message: error.message || "An error occurred.",
    title: "Some thing went wrong",
  };
  if (error.status >= 500 && error.status < 600) {
    return {
      ...errorConfig,
      variant: "server",
      message:
        error.message || "A server error occurred. Please try again later.",
      title: "Server Error",
    };
  }
  if (error.code) {
    return {...errorConfig, message: error.message, title: error.statusText};
  }

  return errorConfig;
}
