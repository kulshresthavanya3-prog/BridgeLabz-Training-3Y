
// 1. Function to load tasks
function loadTasks() {

    let filter = $("#filter").val();

    let url = "http://localhost:3003/tasks";

    // 2. Add query parameters
    if (filter === "completed") {
        url = url + "?completed=true";
    }
    else if (filter !== "") {
        url = url + "?priority=" + filter;
    }

    // 3. Send GET AJAX request
    $.ajax({

        url: url,
        type: "GET",

        success: function(data) {

            $("#taskList").html("");

            $("#error").html("");

            // 4. Display tasks
            data.forEach(function(task) {

                $("#taskList").append(`
                    <li>
                        <input type="checkbox"
                            class="taskCheck"
                            data-id="${task.id}"
                            ${task.completed ? "checked" : ""}>

                        <b>${task.title}</b>

                        <span class="${task.priority}">
                            (${task.priority})
                        </span>

                    </li>
                `);

            });

            if (data.length === 0) {
                $("#taskList").html("No tasks found");
            }

        },

        error: function() {
            $("#error").html("Error loading tasks");
        }

    });

}


// 5. Load all tasks when page opens
loadTasks();


// 6. Reload tasks when dropdown changes
$("#filter").change(function() {
    loadTasks();
});


// 7. Handle checkbox click
$("#taskList").on("change", ".taskCheck", function() {

    let id = $(this).data("id");

    let checkbox = $(this);

    let newStatus = checkbox.is(":checked");

    // 8. Send PATCH request
    $.ajax({

        url: "http://localhost:3003/tasks/" + id,

        type: "PATCH",

        contentType: "application/json",

        data: JSON.stringify({
            completed: newStatus
        }),

        success: function() {
            console.log("Task status updated");
            loadTasks();
        },

        error: function() {

            alert("Error updating task");

            // Revert checkbox
            checkbox.prop("checked", !newStatus);

        }

    });

});
