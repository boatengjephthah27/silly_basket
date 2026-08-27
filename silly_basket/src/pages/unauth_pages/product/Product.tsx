import { filter, products } from "../../../lib/constant";
import { useNavigate, useSearchParams } from "react-router-dom";

const Product = () => {
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();

	// const [filteredProducts, setFilteredProducts] = useState(products);

	const categoryQueryParam = searchParams.get("category") || "";

	console.log("object", categoryQueryParam);

	const filteredProductsByCategory = products?.filter((item) => {
		if (item?.category === categoryQueryParam) {
			return true;
		}

		return item?.category?.includes(categoryQueryParam);
	});

	// useEffect(() => {
	// 	return () => setFilteredProducts(filteredProductsByCategory);
	// }, [categoryQueryParam]);

    



	return (
		<div className="flex items-center justify-center flex-col gap-12 flex-1 w-full">
			<div>
				<p className="font-semibold text-xl mb-4 ">Filters</p>

				{filter?.map((item) => (
					<div key={item?.name} className="mb-5 flex">
						<p className="italic"> {item?.name} </p>

						<div className="flex items-center justify-center gap-3 mt-5">
							{item?.options?.map((itemz) => (
								<button
									onClick={() => navigate(`/products?${item?.name}=${itemz}`)}
									key={itemz}
									className="cursor-pointer"
								>
									{itemz}
								</button>
							))}
						</div>
					</div>
				))}
			</div>

			<div>
				{filteredProductsByCategory?.map((item: any) => {
					const { id, name, description } = item;

					return (
						<div
							onClick={() => navigate(`/product/${id}`)}
							key={`${id}-${name}`}
							className="p-4 rounded-lg shadow"
						>
							<p>{name}</p>
							<p> {description?.slice(0, 15)}... </p>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default Product;
