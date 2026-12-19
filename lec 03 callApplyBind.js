/* let name = {
    firstName: "Yash",
    lastName: "lalawat",
    printFullName: function() {
        console.log(this.firstName + " " + this.lastName);
    }

    //this refers to the name object
}

name.printFullName();

let name2 = {
    firstName: "Sachin",
    lastName: "Tendulkar"
}

//Function borrowing
name.printFullName.call(name2); */



let name = {
    firstName: "Yash",
    lastName: "lalawat",
}
const printFullName = function(hometown , state) {
    console.log(this.firstName + " " + this.lastName + " from " + hometown + " , " + state);
}

printFullName.call(name , "YNR" , "Haryana");

let name2 = {
    firstName: "Sachin",
    lastName: "Tendulkar"
}

printFullName.call(name2 , "Mumbai" , " Maharashtra");

printFullName.apply(name2, ["Mumbai" , " Maharashtra"]);

const printMyName = printFullName.bind(name ,"YNR" , "Haryana");
printMyName();