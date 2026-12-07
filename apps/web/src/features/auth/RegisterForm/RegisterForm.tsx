import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {FormContainer} from "../../../components/ui/FormContainer/FormContainer";
import {PillButton} from "../../../components/ui/PillButton/PillButton";
import {authClient} from "../../../lib/auth-client";
import {ErrorState} from "../../feedback/components/ErrorState/ErrorState";
import type {ErrorConfig} from "./../../../lib/types";
import {mapRegisterError} from "./helper/mapRegisterError";

export function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const [errorConfig, setErrorConfig] = useState<ErrorConfig | null>(null);

  async function submitHandler(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("submitt clicked");
    const formData = {name, password, email};
    const {data, error} = await authClient.signUp.email(formData);

    if (data) {
      navigate("/polls");
    }

    if (error) {
      const errorConfig: ErrorConfig = mapRegisterError(error);
      setErrorConfig(errorConfig);
    }
  }

  return (
    <FormContainer>
      {errorConfig && (
        <ErrorState
          message={errorConfig.message}
          title={errorConfig.title}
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
      <h2>sign up</h2>
      <form onSubmit={submitHandler}>
        <label>
          <p>Your user name</p>
          <input
            type='text'
            required
            name='name'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          <p>email</p>
          <input
            type='email'
            required
            name='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
          />
        </label>
        <PillButton type='submit' variant='primary'>
          SignUp
        </PillButton>
      </form>
    </FormContainer>
  );
}
