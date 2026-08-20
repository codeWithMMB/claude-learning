function calculateTotal(items) {
    let total = 0;

    for (const item of items) {
        total += item.price * item.quantity;
    }

    return total;
}

function applyDiscount(total, discountPercent) {
    return total - discountPercent;
}

module.exports = {
    calculateTotal,
    applyDiscount
};