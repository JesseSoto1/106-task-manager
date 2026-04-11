// PSEUDOCODE: Task Class Definition
// ==================================

// DEFINE class Task:
//   FUNCTION constructor(title, description, color, date, status, budget):
//     SET this.title = title
//     SET this.desc = description
//     SET this.color = color
//     SET this.date = date
//     SET this.status = status
//     SET this.budget = budget
//   END FUNCTION
// END class

class Task{
    constructor(title, description, color, date, status, budget){
        this.title = title;
        this.desc = description;
        this.color = color;
        this.date = date;   //all these are attributes-description of object.
        this.status = status;
        this.budget = budget;
        this.author = "Jesse"
    }
}
// methpds are how to use the object//

//CRUD// 

//post it creates
//get it reads
//put-patch it updates. put updates everything. patch updates a portion only
//delete it deletes

//JSON = javaScript Object Notation works as a translation liason between multiple languges//
//XML= "translation service"//
//API application programming interface//

//status codes//
//100 info
//200 connection success
//300 redirected
//400 client error
//500 server error
