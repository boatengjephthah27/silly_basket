import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
	const navigate = useNavigate();

	return (
		<div>
			<p>Home</p>
			<button
				onClick={() => navigate("/dashboard")}
				className="border border-solid p-4 mt-12 cursor-pointer"
			>
				Go to the dashboard
			</button>
			<button
				onClick={() => navigate("/product")}
				className="border border-solid p-4 mt-12 cursor-pointer"
			>
				Go to Products
			</button>

			{/* Navigation -  useNavigate, Navlink, Link */}
		</div>
	);
};

export default Home;
