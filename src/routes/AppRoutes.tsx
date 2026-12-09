import { Routes, Route } from "react-router";

import Dashboard from "../dashboard/Dashboard";
import ProductDetails from "../details/ProductDetails";
import NotFound from "../shared/NotFound";

import type { ShopProps } from "../types/shopProps";

export default function AppRoutes(props: ShopProps) {

    return (
        <Routes>

            <Route
                path="/"
                element={<Dashboard {...props} />}
            />

            <Route
                path="/products/:id"
                element={<ProductDetails />}
            />

            <Route
                path="*"
                element={<NotFound />}
            />

        </Routes>
    );
}