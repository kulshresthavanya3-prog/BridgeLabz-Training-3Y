
// 1. Select all products
let products = document.querySelectorAll(".product");

// 2. Click on product to highlight
products.forEach(function(product) {

    product.addEventListener("click", function() {

        product.classList.toggle("highlight");

    });

    // 3. Favorite button
    let favorite = product.querySelector(".favorite");

    favorite.addEventListener("click", function(event) {

        event.stopPropagation();

        favorite.classList.toggle("selected");

    });

    // 4. Check product stock
    product.addEventListener("click", function() {

        if (product.dataset.stock === "out") {
            alert("Sorry! This product is out of stock.");
        }

    });

});
