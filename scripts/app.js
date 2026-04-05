function saveTask(){
    console.log("Hello World");
    //get values from DOM//
    const title = $("#txtTitle").val();
    const desc = $("#txtDescription").val();
    const color = $("#selColor").val();
    const date = $("#selDate").val();
    const status = $("#selStatus").val();
    const budget = $("#numBudget").val();
// create object using our class (MODEL)//
    const taskToSave = new Task (title, desc, color, date, status, budget);
//log to verify//
    console.log(taskToSave);
    displayTask(taskToSave);


}
function displayTask(task){
  // Create the HTML syntax using values from the task object
  // Note the style="border-color:${task.color}" -> Dynamic Styling!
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
    </div>`;
    
  // Inject the new HTML into the DOM Tree
    $(".list").append(syntax);

}
const API = "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks";
function loadTask(){
    $.ajax({
        type: "GET", //http verb:  read
        url: API, //destination
        success: function(data){// if the server allows the request//
            console.log("Server responded with", data);

        },
        error: function(err){// if the server refuse the request//
            console.log(err);
        }
    })  //async JavaScript XML//
}

function init(){
    console.log("Deployment");
    //hooks//
    $("#btnSave").click(saveTask);
    //load data
    loadTask();
    
}


// forces m computer to execute the html and css first
window.onload = init;


