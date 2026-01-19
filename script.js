function startCalculation() {
    let startAge= Number(document.getElementById("inputStartAge").value);
    let currentAge = Number(document.getElementById("inputAge").value);
    let cigs = Number(document.getElementById("inputCigarrettes").value);

    if(startAge<=0 || startAge>=currentAge || cigs<=0){
        alert("Enter valid values");
        return;
    }
    

    let smokingYears=currentAge-startAge;
    let earlyPenalty=startAge <18? 1.5:1;
    let yearsLost=smokingYears+(cigs/6)*earlyPenalty;
    let ExpectedAge=80-yearsLost;
    
    document.getElementById("lifeLeftResult").innerHTML = "Expected Age: " + ExpectedAge.toFixed(0);
    document.getElementById("totalLostResult").innerHTML = "Years Lost: " + yearsLost.toFixed(0);
}