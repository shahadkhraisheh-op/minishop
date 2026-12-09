import AppRoutes from "./routes/AppRoutes";
import { useCart } from "./utils/cartUtils";

import "./App.css";

export default function App() {
  const cart = useCart();

  return (
    <div className="app">
      <AppRoutes {...cart} />
    </div>
  );
}
