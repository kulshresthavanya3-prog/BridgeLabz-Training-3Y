
// 1. Show skeleton loading
document.querySelectorAll(".card h1").forEach(function(item) {
    item.classList.add("skeleton");
});

// 2. Fetch all three APIs simultaneously
Promise.all([

    fetch("http://localhost:3004/users")
        .then(response => {
            if (!response.ok) throw new Error("Users API failed");
            return response.json();
        })
        .catch(() => null),

    fetch("http://localhost:3004/orders")
        .then(response => {
            if (!response.ok) throw new Error("Orders API failed");
            return response.json();
        })
        .catch(() => null),

    fetch("http://localhost:3004/products")
        .then(response => {
            if (!response.ok) throw new Error("Products API failed");
            return response.json();
        })
        .catch(() => null)

])

// 3. Display data after all requests finish
.then(function(data) {

    let users = data[0];
    let orders = data[1];
    let products = data[2];

    // Remove skeleton effect
    document.querySelectorAll(".card h1").forEach(function(item) {
        item.classList.remove("skeleton");
    });

    // 4. Display total counts
    document.getElementById("users").innerText =
        users === null ? "N/A" : users.length;

    document.getElementById("orders").innerText =
        orders === null ? "N/A" : orders.length;

    document.getElementById("products").innerText =
        products === null ? "N/A" : products.length;

    // 5. Show warning if any API fails
    if (users === null || orders === null || products === null) {

        document.getElementById("warning").innerText =
            "Some data could not be loaded.";

    }

})
.catch(function(error) {

    document.getElementById("warning").innerText =
        "Something went wrong.";

});
