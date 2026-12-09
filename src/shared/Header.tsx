import Logo from "./logo";

import SearchBar from "../dashboard/SearchBar";

import CartButton from "../cart/CartButton";

interface HeaderProps {
    search?: string;

    onSearch?: (value: string) => void;

    cartCount: number;

    onOpenCart: () => void;
}

export default function Header({
    search = "",
    onSearch,
    cartCount,
    onOpenCart
}: HeaderProps) {

    return (
        <header className="header">

            <Logo />

            {onSearch ? (

                <SearchBar
                    value={search}
                    onChange={onSearch}
                />

            ) : (

                <div className="header-spacer" />

            )}

            <CartButton
                count={cartCount}
                onClick={onOpenCart}
            />

        </header>
    );
}