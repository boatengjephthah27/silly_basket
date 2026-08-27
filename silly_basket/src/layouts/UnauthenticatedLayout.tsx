import { Outlet } from "react-router-dom";
import UnauthenticatedWrapper from "../Wrappers/UnauthenticatedWrapper";

const UnauthenticatedLayout = () => {
	return (
		<UnauthenticatedWrapper>
			<Outlet />
		</UnauthenticatedWrapper>
	);
};

export default UnauthenticatedLayout;


