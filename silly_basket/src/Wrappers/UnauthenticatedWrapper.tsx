import React from "react";

const UnauthenticatedWrapper = ({
	children,
}: {
	children: React.ReactElement;
}) => {
	return (
		<div>
			<div>Navbar</div>
			<div>{children}</div>
		</div>
	);
};

export default UnauthenticatedWrapper;
