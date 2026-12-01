import { Link, useNavigate } from "react-router-dom";

function LinkButton({ children, to, className = "", ...props }) {
    const navigate = useNavigate();
    const classNames = `${className}text-yellow-500 hover:text-yellow-600 hover:underline`;
    if (to === "-1") {
        return (
            <button onClick={() => navigate(-1)} className={classNames} {...props}>{children}</button>
        );
    }
    return (
        <Link to={to} className={classNames} {...props}>{children}</Link>
    );
}

export default LinkButton;