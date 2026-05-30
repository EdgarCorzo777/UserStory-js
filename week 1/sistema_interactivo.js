// We ask the user to input their name.
const name = prompt('Input your name:');

// We ask the user to input their age.
const age = +prompt('Input yout age:');

// We check if age is not a number using the function 'isNaN'.
if(isNaN(age)){
    console.error('Error: Please, input an age only in numbers.');
}else if (age >= 18){ // We check if the person is older or iqual to 18.
    console.log(`Hey ${name}, you are an adult, !Get ready for big chances in the programming's world!`);
}else{ // If that's not the case, we show a message that says that the person is a minor.
    console.error(`Hey ${name}, you are a minor, !Keep learning and enjoying the world of coding!`);
}

