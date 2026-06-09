let input = prompt("What would you like to do?");
let list = [];
while(true){
    if(input==="new"){
        let todo = prompt("Enter new todo");
        list.push(todo);
        console.log(`${todo} added to the list`);
    }
    else if(input==="list"){
        console.log("**********");
        for(let i=0; i<list.length; i++){
            console.log(`${i} : ${list[i]}`);
        }
        console.log("**********");
    }
    else if(input==="delete"){
        let index = parseInt(prompt("Enter index of todo to delete"));
        if(index>=0 && index<list.length){
            list.splice(index,1);
            console.log("ToDo deleted successfully");
        }
        else{
           console.log("Please enter valid index");
        }
    }
    else if(input==="quit"){
        console.log("You exited the app");
        break;
    }
    else{
        console.log("Please enter valid command");
    }
    input = prompt("what would you like to do");
}