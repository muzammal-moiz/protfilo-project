const question = [
    {
        'que': 'Which of the following is a Markup language?',
        'a': 'HTML',
        'b': 'CSS',
        'c': 'JavaScript',
        'd': 'Php',
        'corect': 'a',


    },
    {
        'que': 'What year was JavaScript launched?',
        'a': '1996',
        'b': '1995',
        'c': '1994',
        'd': 'none of the above',
        'corect': 'b',


    },
    {
        'que': 'What dose CSS Stand for?',
        'a': 'Hypertext Markup language',
        'b': 'Cascading Style sheet',
        'c': 'Jason Object Notation',
        'd': 'Helicopters Terminals Moterboats Lamborginis ',
        'corect': 'b',
    }
]
let index = 0;
let total = question.length;
let right = 0,
    wrong = 0;
const QuizBox = document.getElementById("QuizBox")
const OptionInputs = document.querySelectorAll(".Option")
const loadquestion = () => {
    if (index == total) {
        return endQuiz()
    }
    reset()
    const data = question[index]
    QuizBox.innerText = `${index + 1}) ${data.que}`;
    // QuizBox.innerText =(index +1) + ")"  + data.que;

    OptionInputs[0].nextElementSibling.innerText = data.a;
    OptionInputs[1].nextElementSibling.innerText = data.b;
    OptionInputs[2].nextElementSibling.innerText = data.c;
    OptionInputs[3].nextElementSibling.innerText = data.d;
}

const SubmitQuiz = () => {
    const data = question[index]
    const ans = getAnswer()
    if (ans == data.corect) {
        right++;
    } else {
        wrong++;
    }
    index++;
    loadquestion();
    return;
}

const getAnswer = () => {
    let answer;
    OptionInputs.forEach(
        (input) => {
            if (input.checked) {
                answer = input.value
            }
        }
    )
    return answer;
}

const reset = () => {
    OptionInputs.forEach(
        (input) => {
            input.checked = false;

        }
    )
}

const endQuiz = () => {
    document.getElementById("box").innerHTML = `
    <div style="text-align:center">
    <h3> Thank You for palying the Quizs</h3>
    <h2 style="margin-top:10px"> ${right} / ${total} are correct </h2>
    </div>
    `
}
//inital call
loadquestion();