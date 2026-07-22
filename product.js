// Product class with tax calculation
export class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    // Calculate price with 16% tax
    withTax() {
        return this.price * 1.16;
    }

    // Helper to get tax amount
    getTaxAmount() {
        return this.price * 0.16;
    }
}

// Helper function to determine grade based on price
export function gradeOf(product) {
    const price = product.price;
    if (price < 10) return 'Budget';
    if (price < 50) return 'Standard';
    if (price < 100) return 'Premium';
    return 'Luxury';
}