import { Link } from "react-router";

export default function Logo() {
    return (
        <Link to="/" className="logo">
            Mini<span>Shop</span>
        </Link>
    );
}