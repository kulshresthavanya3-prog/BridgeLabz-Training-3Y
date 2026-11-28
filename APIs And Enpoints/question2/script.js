
// 1. Get employee container
let container = document.getElementById("employees");

// 2. Fetch employees using XMLHttpRequest
let xhr = new XMLHttpRequest();

xhr.open("GET", "http://localhost:3002/employees", true);

xhr.onload = function() {

    if (xhr.status === 200) {

        let employees = JSON.parse(xhr.responseText);

        // Display employees
        employees.forEach(function(emp) {

            container.innerHTML += `
                <div class="employee" id="emp-${emp.id}">

                    <h3>${emp.name}</h3>

                    <p class="${emp.status}">
                        ${emp.status}
                    </p>

                    <button data-id="${emp.id}">
                        Toggle Status
                    </button>

                </div>
            `;

        });

    }

};

xhr.send();


// 3. Handle toggle button click
container.addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {

        let id = event.target.dataset.id;

        let row = document.getElementById("emp-" + id);

        let statusText = row.querySelector("p");

        // Store old status
        let oldStatus = statusText.innerText;

        // Change status
        let newStatus;

        if (oldStatus === "active") {
            newStatus = "inactive";
        }
        else {
            newStatus = "active";
        }

        // 4. Immediately update UI
        statusText.innerText = newStatus;
        statusText.className = newStatus;

        document.getElementById("error").innerText = "";

        // 5. Send PATCH request
        let patch = new XMLHttpRequest();

        patch.open(
            "PATCH",
            "http://localhost:3002/employees/" + id,
            true
        );

        patch.setRequestHeader(
            "Content-Type",
            "application/json"
        );

        patch.onload = function() {

            if (patch.status >= 200 && patch.status < 300) {

                console.log("Status updated successfully");

            }
            else {

                // 6. Revert UI if request fails
                statusText.innerText = oldStatus;
                statusText.className = oldStatus;

                document.getElementById("error").innerText =
                    "Error updating employee status!";

            }

        };

        patch.onerror = function() {

            // Revert UI
            statusText.innerText = oldStatus;
            statusText.className = oldStatus;

            document.getElementById("error").innerText =
                "Server connection failed!";

        };

        // Send new status
        patch.send(JSON.stringify({
            status: newStatus
        }));

    }

});
