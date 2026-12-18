const readline = require('node:readline/promises')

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

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

async function getUserName() {
    const name = await rl.question("What is your name? ")
    console.log(`Welcome ${name} to take this quiz`)
    askQuestion()
}
getUserName()

let currentIndex = 0
let score = 0

let userAnswers = []
async function askQuestion() {
    if(currentIndex<quiz.length) {
        //display the current question
        console.log('Question', currentIndex+1, quiz[currentIndex].question)

        //using .map to number the options
        let answerOption = quiz[currentIndex].options.map((option, index) => `${index +1} ${option}`).join("\n")
        console.log(answerOption)

        const answer = await rl.question("Enter your answer ")
        
        console.log(answer)

        if((answer > 0 && answer<=quiz[currentIndex].options.length) && !isNaN(Number(answer))) {
            checkAnswer(answer)
        } else {
            console.log("Try again")
        }
        await askQuestion()
    } else {
        console.log("Quiz completed!!")
        displayResults()
        rl.close()
    }

}

function checkAnswer(answer) {
    let correctOption = quiz[currentIndex].correctAnswer
    let selectedOption = quiz[currentIndex].options[answer-1]

    if(correctOption === selectedOption) {
        console.log("Correct Answer!!")
        score++

    } else{
        console.log("Incorrect answer!!")
    }
    currentIndex++
    userAnswers.push(selectedOption)
}

function displayResults(){
    for(let i = 0; i<currentIndex; i++) {
        console.log("Question", i+1, quiz[i].question)
        console.log("Your answer: ", userAnswers[i])
        if(userAnswers[i] === quiz[i].correctAnswer) {
            console.log("Correct")
        } else {
            console.log("Incorrect")
        }
        
    }
    console.log(`Final score: ${score}/${quiz.length}`)
}