import React from "react";

const AuthenticatedWrapper = ({
	children,
}: {
	children: React.ReactElement;
}) => {
	return (
		<div>
			<div>Sidebar</div>
			<div>{children}</div>
		</div>
	);
};

export default AuthenticatedWrapper;
