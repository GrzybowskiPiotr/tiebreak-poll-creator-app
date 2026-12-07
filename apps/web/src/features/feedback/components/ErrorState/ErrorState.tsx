import {PillButton} from "../../../../components/ui/PillButton/PillButton";
import style from "./ErrorState.module.css";

type ErrorVariant = "network" | "server" | "generic" | "notFound";

interface ErrorAction {
  label: string;
  onclick: () => void;
  variant: "primary" | "outline";
  disabled?: boolean;
}

interface ErrorStateProps {
  variant?: ErrorVariant;
  title?: React.ReactNode;
  message?: React.ReactNode;
  actions?: ErrorAction[];
  dismissedAction: ErrorAction[];
}

export function ErrorState({
  variant = "generic",
  title,
  message,
  actions,
  dismissedAction,
}: ErrorStateProps) {
  return (
    <div className={`${style.errorContainer} ${style[variant]}`}>
      <div className={style.error}>
        <h2>
          <span className={`${style.crossIcon}`}>
            <i className={`fa-regular fa-circle-xmark `}></i>
          </span>
          {title}
        </h2>
        <p className={style.message}>{message}</p>
        <div className={style.actions}>
          {actions?.map((action, index) => (
            <PillButton
              key={index}
              onClickHandler={action.onclick}
              variant={action.variant}
              isDisabled={action.disabled}
            >
              {action.label}
            </PillButton>
          ))}
          {dismissedAction?.map((action, index) => (
            <PillButton
              key={index}
              onClickHandler={action.onclick}
              variant={action.variant}
              isDisabled={action.disabled}
            >
              {action.label}
            </PillButton>
          ))}
        </div>
      </div>
    </div>
  );
}
