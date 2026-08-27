import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../../../lib/constant";
import type { ProductDetailsType } from "../../../interface/types";

const ProductDetails = () => {
	const { id } = useParams();
	const { name } = useParams();

	const paramObj = { id: "value" };

	const [product, setProduct] = useState<ProductDetailsType>();

	console.log("params object", id);

	useEffect(() => {
		const productInView: ProductDetailsType | undefined = products?.find(
			(item) => {
				const product = item?.id === Number(id);

				console.log("product", product);

				return product;
			},
		);

		return () => setProduct(productInView);
	}, [id]);

	return (
		<div className="flex items-center flex-col justify-center w-full h-full flex-1 p-4 border border-solid">
			<p> {product?.name} </p>
			<p> {product?.description} </p>
		</div>
	);
};

export default ProductDetails;
