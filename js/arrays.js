let products = [

    {
        id: 1,
        name: "iPhone 16",
        price: 79999,
        brand: "Apple",
        category: "Mobile",
        color: "Black",
        rating: 4.8
    },

    {
        id: 2,
        name: "Galaxy S25",
        price: 74999,
        brand: "Samsung",
        category: "Mobile",
        color: "Blue",
        rating: 4.6
    },

    {
        id: 3,
        name: "MacBook Air M4",
        price: 114999,
        brand: "Apple",
        category: "Laptop",
        color: "Silver",
        rating: 4.9
    },

    {
        id: 4,
        name: "HP Pavilion",
        price: 65000,
        brand: "HP",
        category: "Laptop",
        color: "Grey",
        rating: 4.3
    },

    {
        id: 5,
        name: "Sony WH-1000XM5",
        price: 24999,
        brand: "Sony",
        category: "Headphones",
        color: "Black",
        rating: 4.7
    }

];

console.log(products);

console.log("==========================")

products.sort((a, b) => b.id - a.id);
console.log("Products sorted by ID:");
console.log(products);

console.log("=========================");

products.sort((a, b) => b.name - a.name);
console.log("Products sorted by ID:");
console.log(products);

console.log("=========================");

let result = products.filter((p) => {
    return p.price >= 70000 && p.price <= 100000;
});
console.log("Products between 1000 and 2000:");
console.log(result);

console.log("=========================");

let result = products.filter((p) => {
    return p.id % 2 == 0;
});
console.log("Products with even IDs:");
console.log(result);

