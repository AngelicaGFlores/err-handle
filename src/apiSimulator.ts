interface Product {
    name: string;
    price: number;
}

const relatedProducts: Product[] = [
    {name: 'mouse', price: 20},
    {name: 'monitor', price:80}
]


function getProductDetails() {
	return new Promise<Product>((resolve, _reject) => {
		const product: Product = { name: "Keyboard", price: 500 };

		setTimeout(() => resolve(product), 1000);
	});
}

function getProductReviews() {
	return new Promise<string[]>((resolve, _reject) => {
		const reviews: string[] = ["good product", "excellent product"];
		setTimeout(() => resolve(reviews), 1000);
	});
}

function getRelatedProduct() {
	return new Promise<Product[]>((resolve, _reject) => {
		setTimeout(() => _reject("Error fetching data"), 100);
	});
}

Promise.race([getProductDetails(), getProductReviews(), getRelatedProduct()])
	.then((data) => console.log(data))
	.catch((e) => console.error(e));



