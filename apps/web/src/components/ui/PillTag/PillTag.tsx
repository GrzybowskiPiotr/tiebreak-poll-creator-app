import style from "./PillTag.module.css";
export function PillTag({text}: {text: string}) {
  return (
    <div className={style.pillTag} data-type='pillTag'>
      <p>{text}</p>
    </div>
  );
}
