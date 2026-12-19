/* document.querySelector("#category")
    .addEventListener('click' , (e) => {
        console.log(e.target);
        if(e.target.tagName == 'LI') {
            window.location.href = "/" + e.target.id;
        }
    }); */

// Output : when we click on laptop
// <li id="laptops">…</li>



// another example
document.querySelector("#form")
    .addEventListener('keyup' , (e) => {
        console.log(e);
        if(e.target.dataset.upppercase != undefined) {
            e.target.value = e.target.value.toUpperCase();
        }
    });