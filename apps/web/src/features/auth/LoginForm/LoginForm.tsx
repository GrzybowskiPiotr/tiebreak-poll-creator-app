import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {FormContainer} from "../../../components/ui/FormContainer/FormContainer";
import {PillButton} from "../../../components/ui/PillButton/PillButton";
import {authClient} from "../../../lib/auth-client";
import {ErrorState} from "../../feedback/components/ErrorState/ErrorState";
import type {ErrorConfig} from "./../../../lib/types";
import {mapLoginError} from "./helper/mapLoginError";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const [errorConfig, setErrorConfig] = useState<ErrorConfig | null>(null);

  async function submitHandler(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = {password, email};
    await authClient.signIn.email(formData, {
      onSuccess() {
        navigate("/polls");
      },
      onError(error) {
        const errorConfig: ErrorConfig = mapLoginError(error.error);
        setErrorConfig(errorConfig);
      },
    });
  }

  return (
    <FormContainer>
      {errorConfig && (
        <ErrorState
          message={errorConfig.message}
          title='Sign In Failed'
          actions={[]}
          dismissedAction={[
            {
              label: "Dismiss",
              variant: "primary",
              onclick: () => setErrorConfig(null),
            },
          ]}
        ></ErrorState>
      )}
      <h2>sign in</h2>

      <form onSubmit={submitHandler}>
        <label>
          <p>Your email</p>
          <input
            type='text'
            required
            name='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete='email'
          />
        </label>
        <label>
          <p>password</p>
          <input
            type='password'
            required
            name='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete='current-password'
          />
        </label>
        <PillButton type='submit' variant='primary'>
          Sign In
        </PillButton>
      </form>
    </FormContainer>
  );
}
