

const rollDice = () => {
    return new Promise((resolve, reject) => {
        let result = Math.floor(Math.random() * 6) + 1;     //Generates a random number multiplying with 6. Adding 1 changes the number from 0-5 to 1-6.

        if (result >= 4) { 
            resolve(`You rolled a ${result}!`);
        } else {
            reject(`You rolled a ${result}, try again.`);
        }
    }); 
};



const playDice = async () => {
    try {
        const result = await rollDice();
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

playDice();