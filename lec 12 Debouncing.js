let counter = 0;

const getData = () => {
    // calls an API and gets data
    console.log("Fetching data...", counter++);
}

const debounce = function(fn , d) {
    let timer;
    return function() {
        let context = this,
            args = arguments;
        
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(context , args);
        }, d);
    }
}

const betterFunction = debounce(getData , 300);