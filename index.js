function task_1() {
    let qty = prompt("Please enter a number: ");

    if(isNaN(qty)) {
        alert("Your input was not a number.");
        return;
    }

    let qtyAddress = document.querySelector("#qty");
    
    qtyAddress.innerHTML = `Quantity: ${qty}`;

    let percentageDec = prompt("Please enter a percentage in decimal format: ");

    if(isNaN(percentageDec)) {
        alert("Your input was not a number.");
        return;
    }

    let product = qty * percentageDec;
    let percentage = percentageDec * 100;

    let percentageAddress = document.querySelector("#task1Output");

    percentageAddress.innerHTML = `${percentage}% of Quantity, ${qty}, is ${product}: `;

}

function task_2() {
    let gradeNum = prompt("Please enter your grade (0-100): ");

    if(isNaN(gradeNum) || gradeNum < 0 || gradeNum > 100) {
        alert("Your input was not a valid grade.");
        return;
    }

    let gradeLetterIf = "Z";

    if(gradeNum >= 91) {
        gradeLetterIf = "A";
    } else if(gradeNum >= 81) {
        gradeLetterIf = "B";
    } else if(gradeNum >= 71) {
        gradeLetterIf = "C";
    } else if(gradeNum >= 61) {
        gradeLetterIf = "D";
    } else {
        gradeLetterIf = "F";
    }

    let gradeLetterSwitch = "Z";
    switch(true) {
        case (gradeNum >= 91):
            gradeLetterSwitch = "A";
            break;
        case (gradeNum >= 81):
            gradeLetterSwitch = "B";
            break;
        case (gradeNum >= 71):
            gradeLetterSwitch = "C";
            break;
        case (gradeNum >= 61):
            gradeLetterSwitch = "D";
            break;
        default:
            gradeLetterSwitch = "F";
    }

    let outputAddress = document.querySelector("#task2Output");
    outputAddress.innerHTML = `Your grade is (a) ${gradeLetterIf} (if) and (b) ${gradeLetterSwitch} (switch).`;

}

function task_3() {
    let profName = prompt("Please enter the punishing professor's name: ");

    let lineToWrite = prompt("Please enter the line to write:");

    let numOfTimes = prompt("Please enter the number of times to write the line:");

    if(isNaN(numOfTimes) || numOfTimes < 1) {
        alert("Your input was not a valid number.");
        return;
    }

    for(let i = 1; i <= numOfTimes; i++) {
        console.log(`${i}: ${lineToWrite}`);
    }
}
