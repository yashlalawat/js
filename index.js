/* //functional programming
const radius = [3 , 1,  2, 4];

const area = function (radius) {
    return Math.PI * radius * radius;
};

const circumference = function (radius) {
    return 2 * Math.PI * radius;
};

const diameter = function (radius) {
    return 2 * radius;
};

const calculate = function(radius , logic) {
    const output = [];
    for(let i = 0;i < radius.length;i++) {
        output.push(logic(radius[i]));
    }
    return output;
};

console.log(calculate(radius, area));
console.log(radius.map(area));
console.log(calculate(radius, circumference));
console.log(calculate(radius, diameter)); */



//lec 19 js
/* //Map function
const arr = [5 , 1 , 3 ,2 , 6];

//Double - [10 , 2 , 6 , 4 , 12]

//tripple - [15 , 3, 9, 6, 18]

//binary - ['101', '1', '11', '10', '110' ]

function double(x) {
    return x*2;
}

function tripple(x) {
    return x*3;
}

// function binary(x) {
//     return x.toString(2);
// }

//const output = arr.map(double);
//const output = arr.map(tripple);
//const output = arr.map(binary);

//write the fun as higher order function
// const output = arr.map(function binary(x) {
//     return x.toString(2);
// });

//using anonymous fun
// const output = arr.map( (x) => {
//     return x.toString(2);
// });

const output = arr.map((x) => x.toString(2));

console.log(output); */



/* //filter function
const arr = [5 , 1, 3, 2, 6];

function isOdd(x) {
    return x % 2;
}

function isEven(x) {
    return x % 2 === 0;
}

function greaterThan4(x) {
    return x > 4;
}

const output = arr.filter(greater);

console.log(output); */



//reduce
/* //find sum 
const arr = [5 , 1, 3, 2, 6];

function findSum(arr) {
    let sum = 0;

    for(let i = 0;i < arr.length ;i++) {
        sum += arr[i];
    }

    return sum;
}

console.log(findSum(arr));

const output = arr.reduce(function (acc , curr) {
    acc = acc + curr;
    return acc;
} , 0);

console.log(output); */



/*  find max
const arr = [5 , 1, 3, 2, 6];

function findMax(arr) {
    let max = 0;

    for(let i = 0;i < arr.length ;i++) {
        if(arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

console.log(findMax(arr));

const output = arr.reduce(function (max , curr) {
    if(max < curr) {
        max = curr;
    }
    return max;
} , 0);

console.log(output); */



const users = [
    { firstName : "elon" , lastName: "musk" , age:50 },
    { firstName : "Bill" , lastName: "gates" , age:60 },
    { firstName : "Mark" , lastName: "zukerburg" , age:50 },
    { firstName : "donald" , lastName: "trump" , age:75},
];

//List of full names
//["akshay sainij" , "bill gates" ...]

// const output = users.map((x) => x.firstName + " " + x.lastName);

// console.log(output);

// { '50': 2, '60': 1, '75': 1 }

// const output = users.reduce(function (acc , curr) {
//     if(acc[curr.age]) {
//         acc[curr.age] = ++acc[curr.age];
//     } else {
//         acc[curr.age] = 1;
//     }

//     return acc;
// } , {});

// console.log(output);

// [ 'elon', 'Mark' ]


//filter-map
// const output = users.filter(x => x.age < 60).map((x) => x.firstName);

const output = users.reduce(function(acc , curr) {
    if(curr.age < 60) {
        acc.push(curr.firstName);
    }

    return acc;
} ,[]);

console.log(output);