let todo = [];

let req = prompt("please enter your request");
while (true) {
    if (req == "quit") {
        console.log("quitting app");
        break;
    }
    if (req == "list") {
        console.log("_____________________");
        for(task of todo){
            console.log(Task);
        }
          console.log("_____________________");
    }else if (req == "add") {
        let task = prompt("please enter the task you want to add");
        todo.push(task);
        console.log("task added");
    }
}