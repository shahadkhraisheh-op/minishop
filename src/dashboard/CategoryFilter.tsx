import CategoryButton from "./CategoryButton";

import type { Category } from "../types/Category";

interface CategoryFilterProps {
    categories: Category[];
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
}

export default function CategoryFilter({
    categories,
    selectedCategory,
    onCategoryChange
}: CategoryFilterProps) {

    return (
        <div className="category-filter">

            <CategoryButton
                label="All"
                isActive={selectedCategory === "all"}
                onClick={() => onCategoryChange("all")}
            />

            {categories.map(category => (

                <CategoryButton
                    key={category.slug}

                    label={category.name}

                    isActive={
                        selectedCategory === category.slug
                    }

                    onClick={() =>
                        onCategoryChange(category.slug)
                    }
                />

            ))}

        </div>
    );
}