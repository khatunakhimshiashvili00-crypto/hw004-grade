 // grade.js - grade for a score from 0 to 100

 //store the student's score 
const score  = 100;

//Create a variable to store the grade 
let grade;

// check the score and assign a grade 
if (score >= 91) {grade = "A";} 
else if (score >= 81) {grade = "B";}
 else if (score  >= 71) {grade = "C";}
 else if (score >= 61) {grade = "D";}
 else if (score >= 51) {grade = "E";}
 else  {grade = "F";}

 
 //Display the final grade 
 console.log(grade);


 //check if the student passed or not 
 let result = score >= 51 ? "passed" : "not passed"
 console.log(result);


 //Check the day of the week using switch statement
 //Each case represents a different day
 //Break stops the execution after a matching case 
 //Default runs when no case matches
 let day = 4;
 switch (day) { case 1: console.log("Monday");
    break; 
    case 2: console.loh("Tuesday");
    break;
    case 3: console.log("wednesday");
    break;
    case 4: console.log("thursday");
    break; 
    default: console.log ("unknown day");}





 











