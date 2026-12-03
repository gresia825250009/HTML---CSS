import styles from "./Button.module.css";

export default function Button({ children, variant = "solid", size = "md", block = false, href, onClick, className = "", ...rest }) {
  const cls = [styles.btn, styles[variant], styles[size], block ? styles.block : "", className].join(" ");

  if (href !== undefined) {
    const handle = (e) => {
      if (href === "#") e.preventDefault();
      onClick?.(e);
    };
    return (
      <a href={href} className={cls} onClick={handle} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
