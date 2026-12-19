/* let sum = function (a) {
    return function(b) {
        if(b)
            return sum(a + b);
        else 
            return a;
    }
} */


/* let sum = (a) => {
    return (b) =>{
        return b ? sum(a + b) : a;
    }
} */


let sum = a => b => b ? sum(a+b) : a;

console.log(sum(1)(2)(3)(4)());