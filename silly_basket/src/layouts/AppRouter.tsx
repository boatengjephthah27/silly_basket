import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UnauthenticatedLayout from "./UnauthenticatedLayout";
import AuthenticatedLayout from "./AuthenticatedLayout";
import { AUTH_ROUTES, UNAUTH_ROUTES } from "../lib/app_navigation";

const AppRouter = () => {
	return (
		<Router>
			<Routes>
				<Route element={<UnauthenticatedLayout />}>
					{UNAUTH_ROUTES?.map((item) => {
						const { name, path } = item;
						return <Route key={name} path={path} element={<item.element />} />;
					})}
				</Route>
				<Route element={<AuthenticatedLayout />}>
					{AUTH_ROUTES?.map((item) => {
						const { name, path } = item;
						return <Route key={name} path={path} element={<item.element />} />;
					})}
				</Route>
			</Routes>
		</Router>
	);
};

export default AppRouter;
