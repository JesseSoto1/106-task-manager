function saveTask() {
    console.log("Hello World");
    //get values from DOM//
    const title = $("#txtTitle").val();
    const desc = $("#txtDescription").val();
    const color = $("#selColor").val();
    const date = $("#selDate").val();
    const status = $("#selStatus").val();
    const budget = $("#numBudget").val();
    // create object using our class (MODEL)//
    const taskToSave = new Task(title, desc, color, date, status, budget);
    //log to verify//
    console.log(taskToSave);
    // displayTask(taskToSave); wrong line of code
    //send to server//
    $.ajax({
        type: "POST", //http verb: CREATE//
        url: API,
        data: JSON.stringify(taskToSave),// convert to String//
        contentType: "application/json",//the label to specify that we are using json//
        success: function (created) {
            console.log("Created", created)
            displayTask(created)
        },
        error: function (err) {
            console.log(err);
        }
    })


}

// function displayTask(task) {
//     console.log("Display task", task);

//     // Create the HTML syntax using values from the task object
//     // Note the style="border-color:${task.color}" -> Dynamic Styling!
//     let syntax = `
//         <div class="task" style="border-color:${task.color}">
//             <div class="info">
//                 <h4>${task.title}</h4>
//                 <p>${task.desc}</p>
//             </div>
            
//             <label class="status">${task.status}</label>

//             <div class="date-budget">
//                 <label>Due: ${task.date}</label>
//                 <label>Budget: $${task.budget}</label>
//             </div>


//         </div>`;

//     // Inject the new HTML into the DOM Tree
//     $(".list").append(syntax);
// }

function displayTask(task){
    let syntax = `
        <div class="task" style="border-color:${task.color}">
            <div class="info">
                <h4>${task.title}</h4>
                <p>${task.desc}</p>
            </div>
            <label class="status">${task.status}</label>
            <div class="date-budget">
                <label>Due: ${task.date}</label>
                <label>Budget: $${task.budget}</label>
            </div>

            <div>
                <button onClick="deleteTask(${task.id})">Delete</button>
            </div>

        </div>`;
    
  // Inject the new HTML into the DOM Tree
  $(".list").append(syntax);
}

function deleteTask(taskId) {
    console.log("Deleting task...", taskId);

    $.ajax({
        type: "DELETE",
        url: API + "/" + taskId,
        success: function() {
            console.log("Task deleted successfully");
            $(".list").html("");
            loadTask();
        },
        error:
        function(error){
            console.log("Error", error);
        }
    })
}



function modify() {
    $.ajax({
        type: "put",
        url: "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks/",
        data: JSON.stringify({
            title: "Hello from the server",
            budget: 999999999999999,
        }),
        contentType: "application/json",
        success: function (response) {
            console.log("Updated", response);
        }, error: function (err) {
            console.log(err);
        }

    })
}

const API = "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks";

function loadTask() {
    $.ajax({
        type: "GET", //http verb:  read
        url: API, //destination
        success: function(data) {// if the server allows the request//
            console.log("Server responded with", data);

            for (let index = 0; index < data.length; index++) {
                console.log("task ", data[index]);

                console.log("index", index);

                if (data[index].author === "Jesse"){
                    displayTask(data[index]);
                }

            }

        },
        error: function (err) {// if the server refuse the request//
            console.log(err);
        }
    })  //async JavaScript XML//
}



function init() {
    console.log("Deployment");
    //hooks//
    $("#btnSave").click(saveTask);
    //load data
    loadTask();

}


// forces m computer to execute the html and css first
window.onload = init;


