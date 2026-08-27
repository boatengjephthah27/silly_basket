import Dashboard from "../pages/auth_pages/Dashboard";
import Home from "../pages/unauth_pages/Home";
import Login from "../pages/unauth_pages/Login";
import Product from "../pages/unauth_pages/product/Product";
import ProductDetails from "../pages/unauth_pages/product/ProductDetails";

export const AUTH_ROUTES = [
	{
		name: "dashboard",
		element: Dashboard,
		path: "/dashboard",
	},
	{
		name: "profile",
		element: Dashboard,
		path: "/profile/:slug",
	},
];

export const UNAUTH_ROUTES = [
	{
		name: "home",
		element: Home,
		path: "/",
	},
	{
		name: "login",
		element: Login,
		path: "/login",
	},
	{
		name: "product",
		element: Product,
		path: "/products",
	},
	{
		name: "product-details",
		element: ProductDetails,
		path: "/product/:id",
	},
];
