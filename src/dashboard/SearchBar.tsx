interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export default function SearchBar({
    value,
    onChange
}: SearchBarProps) {

    return (
        <input
            className="search-bar"
            type="search"
            placeholder="Search products..."
            value={value}
            onChange={(event) =>
                onChange(event.target.value)
            }
        />
    );
}