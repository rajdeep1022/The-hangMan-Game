const hangmanImage = document.querySelector('.hangman_box img');
const keyboardDiv = document.querySelector('.keyboard');
const wordDisplay = document.querySelector('.word_display');
const guessesText = document.querySelector('.guesses_text b');
const gameModel = document.querySelector('.game_model');
const playAgainBtn = document.querySelector('.play_again');
let currentWord,  correctLetters, wrongGuesses;
const maxGuesses = 6;



const resetGame = () => {
    correctLetters = [];
    wrongGuesses = 0;
     hangmanImage.src = `images/hangman-${wrongGuesses}.svg`;
      guessesText.innerText = `${wrongGuesses}/${maxGuesses}`;
    keyboardDiv.querySelectorAll('button').forEach(btn =>
        btn.disabled = false);
    wordDisplay.innerHTML = currentWord.split('').map(() =>` <li class="letter"></li>`).join('');
    gameModel.classList.remove('show');
    

}
const getRandomWord = () => {
    const{ word, hint } = wordList[Math.floor(Math.random() * wordList.length)];
    currentWord = word;
    console.log(word);
    document.querySelector('.hint_text b').innerText = hint;
    resetGame();
    
}


const gameOver = (isVectory) => {

    setTimeout(() => {
        const modelText =  isVectory ? "Congratulations! You guessed the word!" : "Game Over! The word was: ";
        gameModel.querySelector('img').src = `images/${isVectory ? 'victory' : 'lost'}.gif`;
        gameModel.querySelector('h4').innerText = `${isVectory ? 'Congrats' : 'Game Over!'}`;
        gameModel.querySelector('p').innerHTML = `${modelText} <b>${currentWord}</b>`;
       gameModel.classList.add('show');
    }, 300);
}

const initGame = (button, clickedLetter) => {
    // console.log(button, clickedLetter);
    if(currentWord.includes(clickedLetter)){
        [...currentWord].forEach((letter, index) => {
            if(letter === clickedLetter){
                correctLetters.push(letter); 
                wordDisplay.querySelectorAll('li')[index].innerText = letter;
                wordDisplay.querySelectorAll('li')[index].classList.add('guessed');
            }
        } )
    }
    else {
        wrongGuesses++;
        hangmanImage.src = `images/hangman-${wrongGuesses}.svg`;
    }
    button.disabled = true;
    guessesText.innerText = `${wrongGuesses}/${maxGuesses}`;

    if(wrongGuesses === maxGuesses) return gameOver(false);
    if(correctLetters.length === currentWord.length) return gameOver(true);

}

for (let i=97; i<=122; i++){
    const button = document.createElement('button');
    button.innerText = String.fromCharCode(i);
    keyboardDiv.appendChild(button);
    button.addEventListener("click", e => initGame(e.target, String.fromCharCode(i)));
}

getRandomWord();   
playAgainBtn.addEventListener('click', getRandomWord); 