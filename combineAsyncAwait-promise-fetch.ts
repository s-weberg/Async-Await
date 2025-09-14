//Combined Promise and fetch API

const rollDice = () => {
    return new Promise((resolve, reject) => {                      //Returns a promise that resolves or rejects
        let result = Math.floor(Math.random() * 6) + 1;           //Generates a random number between 1 and 6
        if (result >= 4) {  //Success
            resolve(`You rolled a ${result}!`);
        } else {
            reject(`You rolled a ${result}, try again.`); //Failure
        }
    });
};

//Async function that handles dice roll and fetch advice
const rollDiceAdvice = async () => {
    try {
        const result = await rollDice();
        console.log(result);
        const response = await fetch ('https://api.adviceslip.com/advice');   //Fetch random advice
        const data = await response.json();
        console.log('Advice:', data.slip.advice);
    } catch (error) {
        console.log('Error:', error);
    };
};

rollDiceAdvice();    //Calls the function