// event bubbling

/* document.querySelector("#grandparent")
    .addEventListener('click' , () => {
        console.log("grandparent clicked!");
    });

document.querySelector("#parent")
    .addEventListener('click' , ()=>{
        console.log("parent clicked!");
    });

document.querySelector("#child")
    .addEventListener('click' , ()=>{
        console.log("child clicked!");
    }); */


// Output : when we clicked child div
// child clicked!
// parent clicked!
// grandparent clicked!

// Output : when we clicked parent div
// child clicked!
// parent clicked!



// even capturing

/* document.querySelector("#grandparent")
    .addEventListener('click' , () => {
        console.log("grandparent clicked!");
    } , true);

document.querySelector("#parent")
    .addEventListener('click' , ()=>{
        console.log("parent clicked!");
    } , true);

document.querySelector("#child")
    .addEventListener('click' , ()=>{
        console.log("child clicked!");
    } , true); */

// Output : when we click child div
// grandparent clicked!
// parent clicked!
// child clicked!

// Output : when we clicked parent div
// grandparent clicked!
// parent clicked!



// combining event bubbling and capturing

/* document.querySelector("#grandparent")
    .addEventListener('click' , () => {
        console.log("grandparent clicked!");
    } , true); //capturing

document.querySelector("#parent")
    .addEventListener('click' , ()=>{
        console.log("parent clicked!");
    } , false); // bubbling

document.querySelector("#child")
    .addEventListener('click' , ()=>{
        console.log("child clicked!");
    } , true);  //capturing */

// Output : when we clicked on child div
// grandparent clicked!
// child clicked!
// parent clicked!


/* document.querySelector("#grandparent")
    .addEventListener('click' , () => {
        console.log("grandparent clicked!");
    } ,true);   //capturing

document.querySelector("#parent")
    .addEventListener('click' , ()=>{
        console.log("parent clicked!");
    }, false);  //bubbling

document.querySelector("#child")
    .addEventListener('click' , ()=>{
        console.log("child clicked!");
    }, false);  //bubbling */

// Output : when we clicked on child div
// grandparent clicked!
// child clicked!
// parent clicked!



// using stop propagation method

/* document.querySelector("#grandparent")
    .addEventListener('click' , () => {
        console.log("grandparent clicked!");
    } ,false);   //bubbling

document.querySelector("#parent")
    .addEventListener('click' , (e)=>{
        console.log("parent clicked!");
        e.stopPropagation();
    }, false);  //bubbling

document.querySelector("#child")
    .addEventListener('click' , ()=>{
        console.log("child clicked!");
    }, false);  //bubbling */

// Output: when we clicked on child div
// child clicked!
// parent clicked!


document.querySelector("#grandparent")
    .addEventListener('click' , () => {
        console.log("grandparent clicked!");
    } ,true);   //capturing

document.querySelector("#parent")
    .addEventListener('click' , (e)=>{
        console.log("parent clicked!");
        e.stopPropagation();
    }, true);  //capturing

document.querySelector("#child")
    .addEventListener('click' , ()=>{
        console.log("child clicked!");
    }, true);  //capturing

// Output: when we clicked on child div
// grandparent clicked!
// parent clicked!