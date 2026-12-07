import type {AuthError, ErrorConfig} from "../../../../lib/types";

export function mapLoginError(error: AuthError): ErrorConfig {
  const errorConfig: ErrorConfig = {
    variant: "generic",
    message: error.message || "An error occurred.",
    title: "Some thing went wrong",
  };

  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return {
        ...errorConfig,
        variant: "generic",
        message: "The email or password you entered is incorrect.",
        title: "Invalid Credentials",
      };
    default:
      if (error.status >= 500 && error.status < 600) {
        return {
          ...errorConfig,
          variant: "server",
          message: "A server error occurred. Please try again later.",
          title: "Server Error",
        };
      }
      return errorConfig;
  }
}
