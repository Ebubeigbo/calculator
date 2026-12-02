// Toggling the theme
let check1 = document.getElementById("check1");
let check2 = document.getElementById("check2");
let check3 = document.getElementById("check3");

check1.addEventListener("click", () => {
    document.body.id = "";
})
check2.addEventListener("click", () => {
    document.body.id = "theme2";
})
check3.addEventListener("click", () => {
    document.body.id = "theme3";
})


// Calculations 
let result = document.getElementById("result");
let keys = document.getElementsByClassName("keys");
let func = document.getElementsByClassName("funckeys");
let cur = result.textContent

// Number Input
for (let i = 0; i < keys.length; i++) {
    keys[i].addEventListener("click", () => {
        result.textContent += keys[i].textContent;
    })
}

// Operations
for (let j = 0; j < func.length; j++) {
    func[j].addEventListener("click", () => {
        if (func[j].id === "reset") {
            result.textContent = "";
        }
        if (func[j].id === "del") {
            let b = result.textContent.length;
            result.textContent = result.textContent.slice(0, b-1);
        }
        if (func[j].id === "equals") {
            if (result.textContent.includes("+")) {
                let context = result.textContent.split("+");
                let values = context.map((value) => {
                    return Number(value)
                })
                values.reduce((tot, value) => {
                    tot += value
                    result.textContent = tot;
                })
            }
            if (result.textContent.includes("-")) {
                context = result.textContent.split("-");
                values = context.map((value) => {
                    return Number(value)
                })
                values.reduce((tot, value) => {
                    tot -= value
                    result.textContent = tot;
                })
            }
            if (result.textContent.includes("x")) {
                context = result.textContent.split("x");
                values = context.map((value) => {
                    return Number(value)
                })
                values.reduce((tot, value) => {
                    tot *= value
                    result.textContent = tot;
                })
            }
            if (result.textContent.includes("/")) {
                context = result.textContent.split("/");
                values = context.map((value) => {
                    return Number(value)
                })
                values.reduce((tot, value) => {
                    tot /= value
                    result.textContent = tot;
                })
            }
            if (result.textContent.includes(".")) {
                context = result.textContent.split(".");
                if (context.length > 2) {
                    result.textContent = "Error";
                }
            }
        }
    })  
}
