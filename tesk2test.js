function processProducts(products) {
    const availableProducts = products.filter(p => p.inStock);

    return {
        available: availableProducts.map(p => p.name),

        totalPrice: availableProducts.reduce(
            (sum, p) => sum + p.price,
            0
        ),

        cheapest: availableProducts.length
            ? availableProducts.reduce(
                (min, p) => p.price < min.price ? p : min
              ).name
            : undefined,

        priceList: products.map(
            p => `${p.name} — ${p.price} грн`
        )
    };
}

const products = [
    { name: "Чай", price: 50, inStock: true },
    { name: "Кава", price: 100, inStock: false },
    { name: "Сік", price: 40, inStock: true }
];

console.log(processProducts(products));