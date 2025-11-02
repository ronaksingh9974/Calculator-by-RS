let string = "";
let btn1 = document.querySelectorAll(".btn");
Array.from(btn1).forEach((btn1) => {
    btn1.addEventListener("click",(evt) =>{
        if(evt.target.innerHTML == "="){
            string = eval(string);
            document.querySelector("input").value = string;
        }
        else if(evt.target.innerHTML == "C"){
            string = ""
            document.querySelector("input").value = string;
        }
        else{
            console.log(evt.target)
            string = string + evt.target.innerHTML;
            document.querySelector("input").value = string;
        }

    })
})