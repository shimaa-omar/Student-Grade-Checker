let btn = document.getElementById("btn")
btn.addEventListener("click", function checkGrade() {
    let grade = document.getElementById("grade").value;
    let Result = document.getElementById("result"); 
    if(grade < 0 || grade > 100){
        Result.textContent = "Invalid Grade";
        Result.style.color ="rgb(52, 86, 52)";
    }
    else if(grade >= 90){
        Result.textContent = "Excellent";
        Result.style.color="green";
    }
    else if(grade >= 75){
        Result.textContent = "Very Good";
        Result.style.color="yellow";
    }
    else if(grade >= 50){
        Result.textContent = "Pass";
        Result.style.color="orange";
    }
    else{
        Result.textContent = "Fail";
        Result.style.color="red";
    }
})