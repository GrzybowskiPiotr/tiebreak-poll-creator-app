import {authClient} from "./auth-client";

const getSignUpResult = () =>
  authClient.signUp.email({
    name: "",
    email: "",
    password: "",
  });

type SignUpResult = Awaited<ReturnType<typeof getSignUpResult>>;
export type AuthError = NonNullable<SignUpResult["error"]>;

export interface ErrorConfig {
  variant: ErrorVariant;
  message?: string;
  title: string;
}
type ErrorVariant = "network" | "server" | "generic" | "notFound";
