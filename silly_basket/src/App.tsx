import React, { useEffect, useState, type ChangeEvent } from "react";
import "./App.css";
// import Home from "./pages/Home";

const App = () => {
	const [formData, setFormData] = useState({
		first_name: "",
		last_name: "",
		email: "",
	});

	const handleSubmit = (e: any) => {
		e.preventDefault();

		console.log(formData);
	};

	return (
		<div className="flex flex-1 w-screen h-screen items-center justify-center">
			{/* <Home /> */}
			<form onSubmit={handleSubmit} className="p-5 rounded-lg shadow-lg">
				<h1 className="text-center my-5 font-bold text-2xl">
					Sign up to Proceed
				</h1>
				<div className="flex flex-col w-full gap-2">
					<label htmlFor="first_name">First Name</label>
					<input
						id="first_name"
						className="border border-solid p-3"
						name="first_name"
						type="text"
						onChange={(e) => {
							const value = e.target.value;
							setFormData({ ...formData, first_name: value });
						}}
					/>
				</div>
				<div className="flex flex-col w-full gap-2">
					<label htmlFor="last_name">Last Name</label>
					<input
						id="last_name"
						className="border border-solid p-3"
						name="last_name"
						type="text"
						onChange={(e) => {
							const value = e.target.value;
							setFormData({ ...formData, last_name: value });
						}}
					/>
				</div>
				<div className="flex flex-col w-full gap-2">
					<label htmlFor="email">Email</label>
					<input
						id="email"
						className="border border-solid p-3"
						name="email"
						type="email"
						onChange={(e) => {
							const value = e.target.value;
							setFormData({ ...formData, email: value });
						}}
					/>
				</div>

				<div className="mt-8 mb-2">
					<button
						// onClick={handleSubmit}
						type="button"
						className="px-6 py-2 bg-green-600 text-white hover:bg-green-600/80 transition-all duration-300 cursor-pointer"
					>
						Sign up
					</button>
				</div>
			</form>
		</div>
	);
};

export default App;

// primitive props - strings, number, boolean, etc.....
// object = {}
// destructing and spread = {name, age, ...rest} = details
// arrays = []
// map function =
//  function
//  useeffect
//  prop drilling

// c1 - button (button text)
// c2 - description section card
// c3 - product card
// c4 -
// c5 -
// c6 - buttonText = Add to cart
// Forms and states
