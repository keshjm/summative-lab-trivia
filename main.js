const readline = require('node:readline/promises')

//Array of objects containing questions, options and the corect answer
const quiz = [
    {
        question: "How many continents are there in the world",
        options: ["7 continents", "6 continents", "10 continents"],
        correctAnswer: "7 continents"
    },
    {
        question: "What is the capital city of Canada",
        options: [ "Washington DC", "Ottawa", "Mexico city"],
        correctAnswer: "Ottawa"
    },
    {
        question: "What is the capital city of Nepal",
        options: ["Kathmandu", "Seoul", "New Delhi"],
        correctAnswer: "Kathmandu"
    },
    {
        question: "What is the capital city of Zambia",
        options: [ "Nairobi", "Kampala","Lusaka"],
        correctAnswer: "Lusaka"
    },
    {
        question: "What is the capital city of Denmark",
        options: ["Copenhagen", "Berlin", "Prague"],
        correctAnswer: "Copenhagen"
    },
    {
        question:"What is the capital city of Cuba",
        options: ["Kingston", "Managua", "Havana"],
        correctAnswer:"Havana"
    }
]

//Global scope variables

let currentIndex = 0
let score = 0

//timer
let startTimer;
let endTimer;
let timer;

//Array that stores the user's selected answers
let userAnswers= []

//creates the readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//function for prompting the user for their name and starting the quiz
async function getUserName() {
    const name = await rl.question("What is your name? ")
    console.log(`Welcome ${name} to take this quiz`)
   
    //records the starting time and countdown
    startTimer = Date.now()
    startQuizTimer()

    //begins to display the quiz questions
    askQuestion()
}

getUserName()

//function for displaying questions and receiving the user's answers
async function askQuestion() {
    if(currentIndex<quiz.length) {
        //display the current question
        console.log('Question', currentIndex+1, quiz[currentIndex].question)

        //using .map to number the options
        let answerOption = quiz[currentIndex].options.map((option, index) => `${index +1} ${option}`).join("\n")
        console.log(answerOption)

        try {
            //waits for the user to enter an answer
            const answer = await rl.question("Enter your answer ")
            console.log(answer)
            //input validation
            if((answer > 0 && answer<=quiz[currentIndex].options.length) && !isNaN(Number(answer))) {
                //checks whether the selected answer is correct
                checkAnswer(answer)

            } else {
                console.log("Try again")
            }
            await askQuestion()

        } catch (error) {
            console.log("The quiz has ended")
        }
    } else {
        console.log("Quiz completed!!")
        
        endTimer= Date.now()
        //calculates time taken in seconds
        let timeTaken = (endTimer-startTimer)/1000
        console.log(`Time taken: ${timeTaken} seconds`)
        //stops the countdown
        clearTimeout(timer)
        //displays the final results
        displayResults()
        
        rl.close()
    }

}

//function for checking the user's selected answer against the correct answer
function checkAnswer(answer) {
    //retrieving the correct answer
    let correctOption = quiz[currentIndex].correctAnswer
    //retrieving the user's answer
    let selectedOption = quiz[currentIndex].options[answer-1]

    if(correctOption === selectedOption) {
        console.log("Correct Answer!!")
        score++

    } else{
        console.log("Incorrect answer!!")
    }

    currentIndex++
    // stores the user's answers
    userAnswers.push(selectedOption)
}

function displayResults(){
    
    for(let i = 0; i<currentIndex; i++) {
        //displaying each question and the user's answer
        console.log("Question", i+1, quiz[i].question)
        console.log("Your answer: ", userAnswers[i])
        //checking whether the answer is correct
        if(userAnswers[i] === quiz[i].correctAnswer) {
            console.log("Correct")
        } else {
            console.log("Incorrect")
        }
        
    }
    //displaying the final score
    console.log(`Final score: ${score}/${quiz.length}`)
}
// function for setting a timer
function startQuizTimer() {
    timer = setTimeout(() => {
        console.log("\n Time is up!")
        //displaying the results for the questions already answered
        displayResults()
        rl.close()
    }, 30000)
    
    return timer;

}
