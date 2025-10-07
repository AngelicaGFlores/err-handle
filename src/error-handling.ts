interface Order {
	productId: string;
	quantity: number;
	price: number;
}

class ValidationError extends Error {
	name: string;
	constructor(message: string) {
		super(message);
		this.name = "ValidationError";
	}
}

class PaymentError extends Error {
	constructor(message: string) {
		super(message);
		this.name = "paymentError";
	}
}

function processOrder(order: Order) {
	if (order.quantity < 1) {
		//Throws a validationError if quantity is less than 1.
		throw new ValidationError("Quantity must be greater than 0.");
	}
	if (order.price < 1) {
		//throws a payment Error if price is not a positive
		throw new ValidationError("Quantity must be greater than 0");
	}
	console.log("Order wa processed sucessfully.");
}

function handleOrder(order: Order) {
	try {
		processOrder(order);
	} catch (error) {
		if (error instanceof ValidationError) {
			console.error(`Validation Error" ${error.message}`);
		} else if (error instanceof PaymentError) {
			console.error(`payment Error: ${error.message}`);
		} else {
			console.error(`An unexpected error occured: ${error.messages}`);
		}
	}
}

const promise1 = new Promise((resolve, reject) => {
	setTimeout(resolve, 500, "one");
});

const promise2 = new Promise((resolve, reject) => {
	setTimeout(resolve, 100, "two");
});

Promise.race([promise1, promise2]).then((value) => {
	console.log(value);
	// Both resolve, but promise2 is faster
});
