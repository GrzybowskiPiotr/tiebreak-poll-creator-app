import {createBrowserRouter} from "react-router-dom";
import {MainLayout} from "../components/layout/MainLayout/MainLayout";
import {LoginForm} from "../features/auth/LoginForm/LoginForm";
import {RegisterForm} from "../features/auth/RegisterForm/RegisterForm";
import {ErrorState} from "../features/feedback/components/ErrorState/ErrorState";
import {requireAuthLoader} from "../lib/requireAuthLoader";
import {CreatePoll} from "../pages/CreatePoll/CreatePoll";
import {Landing} from "../pages/Landing/Landing";
import {PollDetails} from "../pages/PollDetails/PollDetails";
import {PollsList} from "../pages/Polls/PollsList";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    path: "/",
    children: [
      {
        path: "/",
        element: <Landing />,
      },
      {
        path: "/signin",
        element: <LoginForm />,
      },
      {
        path: "/signup",
        element: <RegisterForm />,
      },
      {
        loader: requireAuthLoader,
        errorElement: (
          <ErrorState
            message='An error occurred.'
            dismissedAction={[
              {
                label: "Retry",
                variant: "primary",
                onclick: () => window.location.reload(),
              },
            ]}
          />
        ),
        children: [
          {
            path: "polls",
            element: <PollsList />,
          },
          {
            path: "polls/new",
            element: <CreatePoll />,
          },
          {
            path: "polls/:poll_id",
            element: <PollDetails />,
          },
        ],
      },
    ],
  },
]);
