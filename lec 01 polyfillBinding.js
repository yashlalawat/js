/* let name = {
    firstName: "Yash",
    lastName: "lalawat"
};

let printName = function() {
    console.log(this.firstName + " " + this.lastName);
}

let printMyName = printName.bind(name);
printMyName();

Function.prototype.myBind = function(...args) {
    let obj = this
    return function() {
        obj.call(args[0]);
    }
}

let printMyName2 = printName.myBind(name);
printMyName2(); */

// output
// Yash lalawat
// Yash lalawat



/* let name = {
    firstName: "Yash",
    lastName: "lalawat"
};

let printName = function(hometown) {
    console.log(this.firstName + " " + this.lastName + " , " + hometown);
}

let printMyName = printName.bind(name , "YNR");
printMyName();

Function.prototype.myBind = function(...args) {
    let obj = this
    return function() {
        obj.call(args[0]);
    }
}

let printMyName2 = printName.myBind(name , "YNR");
printMyName2(); */

// output
// Yash lalawat , YNR
// Yash lalawat , undefined



/* let name = {
    firstName: "Yash",
    lastName: "lalawat"
};

let printName = function(hometown) {
    console.log(this.firstName + " " + this.lastName + " , " + hometown);
}

let printMyName = printName.bind(name , "YNR");
printMyName();

Function.prototype.myBind = function(...args) {
    let obj = this
        params = args.slice(1);
    return function() {
        obj.call(args[0] , params);
    }
}

let printMyName2 = printName.myBind(name , "YNR");
printMyName2(); */

// output
// Yash lalawat , YNR
// Yash lalawat , YNR



/* let name = {
    firstName: "Yash",
    lastName: "lalawat"
};

let printName = function(hometown , state) {
    console.log(this.firstName + " " + this.lastName + " , " + hometown + " , " + state);
}

let printMyName = printName.bind(name , "YNR");
printMyName("Haryana");

Function.prototype.myBind = function(...args) {
    let obj = this
        params = args.slice(1);
    return function() {
        obj.apply(args[0] , params);
    }
}

let printMyName2 = printName.myBind(name , "YNR");
printMyName2("Haryana"); */

// output
// Yash lalawat , YNR , Haryana
// Yash lalawat , YNR , undefined



/* let name = {
    firstName: "Yash",
    lastName: "lalawat"
};

let printName = function(hometown , state) {
    console.log(this.firstName + " " + this.lastName + " , " + hometown + " , " + state);
}

let printMyName = printName.bind(name , "YNR");
printMyName("Haryana");

Function.prototype.myBind = function(...args) {
    let obj = this
        params = args.slice(1);
    return function(...args2) {
        obj.apply(args[0] ,[...params , ...args2]); //use apply instead of call
    }
}

let printMyName2 = printName.myBind(name , "YNR");
printMyName2("Haryana"); */

// output
// Yash lalawat , YNR , Haryana
// Yash lalawat , YNR , Haryana



let name = {
    firstName: "Yash",
    lastName: "lalawat"
};

let printName = function(hometown , state ,country) {
    console.log(this.firstName + " " + this.lastName + " , " + hometown + " , " + state + " , " + country);
}

let printMyName = printName.bind(name , "YNR" , "Haryana");
printMyName("India");

Function.prototype.myBind = function(...args) {
    let obj = this
        params = args.slice(1);
    return function(...args2) {
        obj.apply(args[0] ,[...params , ...args2]);
    }
}

let printMyName2 = printName.myBind(name , "YNR" , "Haryana");
printMyName2("India");

// output
// Yash lalawat , YNR , Haryana , India
// Yash lalawat , YNR , Haryana , India