function calculateDiscountedPrice(quantity, pricePerItem) {
    let totalPrice = 0;
    debugger
    for (let i = 1; i <= quantity; i++) {
        totalPrice += pricePerItem;
    }

    if (quantity >= 10) {
        totalPrice *= 0.9;
    }
    console.log(`qty: ${quantity}`);
    console.log(`pricePerItem: ${pricePerItem}`);
    console.log(`totalPrice: ${totalPrice}`);
    return totalPrice;
}

module.exports = calculateDiscountedPrice;