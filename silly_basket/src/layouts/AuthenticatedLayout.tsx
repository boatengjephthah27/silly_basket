import { Outlet, useNavigate } from "react-router-dom";
import AuthenticatedWrapper from "../Wrappers/AuthenticatedWrapper";
import { useEffect } from "react";

const AuthenticatedLayout = () => {
	const navigate = useNavigate();

	const isUserLoggedIn = false;

	useEffect(() => {
		if (isUserLoggedIn) navigate("/login");
	}, []);

	return (
		<AuthenticatedWrapper>
			<Outlet />
		</AuthenticatedWrapper>
	);
};

export default AuthenticatedLayout;

// dashboard
//

// A -> ::K;k

// useEffect - first render the componenet... then run the conditions...,
// useLayoutEffect - first run the condition, then render the component
