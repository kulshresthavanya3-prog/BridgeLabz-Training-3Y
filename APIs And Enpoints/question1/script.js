
// 1. Run when user types in search box
$("#search").on("input", function() {

    let value = $(this).val();

    // Clear old results
    $("#results").html("");

    // If search box is empty
    if (value === "") {
        return;
    }

    // Show loading message
    $("#loading").show();

    // 2. Send AJAX GET request
    $.ajax({

        url: "http://localhost:3001/products?q=" + value,
        type: "GET",

        success: function(data) {

            $("#loading").hide();

            // 3. Check if products are found
            if (data.length === 0) {
                $("#results").html("No products found");
                return;
            }

            // 4. Display products
            data.forEach(function(product) {

                $("#results").append(`
                    <div class="card">
                        <img src="${product.image}">
                        <h3>${product.name}</h3>
                        <p>Price: ₹${product.price}</p>
                    </div>
                `);

            });

        },

        error: function() {
            $("#loading").hide();
            $("#results").html("Error loading products");
        }

    });

});
