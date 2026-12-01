import { Link } from "react-router-dom";

function ButtonYellow({ children, className = "", to, type, ...props }) {
  const base = `bg-yellow-500 text-sm rounded-full font-semibold uppercase text-stone-800 inline-block 
        hover:bg-yellow-400 hover:scale-105 transition-all duration-400
        focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2
         disabled:bg-stone-500 disabled:cursor-not-allowed ${className} `;

  const styles = {
    primary: base + ' px-4 py-2 md:px-6 md:py-4',

    small: base + ' px-4 py-2 md:px-5 md:py-2.5 text-xs md:text-sm',
    secondary: ` inline-block text-sm border-2 border-stone-300 rounded-full font-semibold uppercase 
        text-stone-400 hover:text-stone-800
        hover:bg-yellow-400 hover:scale-105 transition-all duration-400
        focus:outline-none focus:ring-2 focus:ring-stone-200 focus:ring-offset-2
         disabled:bg-stone-500 disabled:cursor-not-allowed px-4 py-2.5 md:px-6 md:py-3.5 ${className}  `,
  }

  if (to) {
    return (
      <Link to={to} className={styles[type]} {...props}>{children}</Link>
    );
  }
  return (
    <button className={styles[type]} {...props}>{children}</button>
  );
}

export default ButtonYellow;