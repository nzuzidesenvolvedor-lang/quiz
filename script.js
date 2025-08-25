const $startGameButton = document.querySelector(".start-quiz")
const $questonsContainer =  document.querySelector(".questons-container")
const $answersContainer = document.querySelector(".answers-container")
const $questionText = document.querySelector(".question")
const $nextQuestionButton = document.querySelector(".next-question")

$startGameButton.addEventListener("click", starGame)
$nextQuestionButton.addEventListener("click", displayNextQuestion)

let currentQuestionIndex = 0
let totalCorrect = 0



function starGame(){
  $startGameButton.classList.add("hide")
  $questonsContainer.classList.remove("hide")
  displayNextQuestion()


}

// codigo para subtituir as perguntas html por js
function displayNextQuestion(){
  resetState()

  if (questions.length == currentQuestionIndex){
    return finshGame()
  }

  $questionText.textContent = questions[currentQuestionIndex].question
  questions[currentQuestionIndex].answers.forEach(answer => {
    const newAnswer = document.createElement("button")
    newAnswer.classList.add("button", "answer")
    newAnswer.textContent = answer.text
    if(answer.correct){
      newAnswer.dataset.correct = answer.correct
    }
    $answersContainer.appendChild(newAnswer)

    newAnswer.addEventListener("click", selectAnswer)

  })
}

function resetState(){
  while ($answersContainer.firstChild){
     $answersContainer.removeChild($answersContainer.firstChild)
  }

  document.body.removeAttribute("class")
  $nextQuestionButton.classList.add("hide")
}

function selectAnswer(event){
  const answerClicked = event.target

  if (answerClicked.dataset.correct) {
    document.body.classList.add("correct")
    totalCorrect++
  }else {
    document.body.classList.add("incorrect")
  }

  document.querySelectorAll(".answer").forEach(button => {
    if (button.dataset.correct) {
      button.classList.add("correct")
    }else {
      button.classList.add("incorrect")
    }

    button.disabled = true
  })

  $nextQuestionButton.classList.remove("hide")
  currentQuestionIndex++

}

//FUNÇÃO DE TERMINO DO JOGO
function finshGame(){
  const totalQuestion = questions.length
  const performance = Math.floor(totalCorrect * 100 / totalQuestion)

let message = ""

switch (true) {
  case (performance >=  90):
  message = "execução bem sucedida"
  break
  case (performance >= 70):
  message = "boa"
  break
  case (performance >= 50):
  message = "suficiente"
  break
  default:
  message = "podes melhorar :-("
}

// na tag <button> acrescentar uma tag <a> para conectar com a outra parte do projeto
// falta resolver o problema das variaveis
$questonsContainer.innerHTML = `<p> voce acertou ${totalCorrect} de ${totalQuestion} questões! <span> Resultado: ${message}</span>  </p>  <button> terminar texte </button>`
    


  var totaErradas = totalQuestiont - totalCorrect 
    document.write("o valor de respostas sertas é de "+totalCorrect+" e de respostas erradas é de "+totaErradas)


}



 //perguntas

 const questions = [
   {
    //A 6783, porque os dois primeiros dígitos estão invertidos, tanto na palavra quanto na figura.
     question: "SACO é o contrario do ASCO assim como 7683 é o contrario de...",
     answers: [
       { text: "15746", correct: false},
       { text: "1256", correct: false},
       { text: "6783", correct: true},
       { text: "4893", correct: false}
     ]
   },

   {
     question: "Se você me disser a verdade, vou matá-lo com minha espada. Se você mentir para mim, vou matá-lo com meu feitiço. O que você deve dizer para se salvar?",
     answers: [
       { text: "não diga nada", correct: false},
       { text: "faz-lhe uma pergunta", correct: false},
       { text: "você não vai me matar com nada", correct: false},
       { text: "você vai me matar com o seu feitiço", correct: true}
     ]
   },

   {
     question: "qual é a matade do dobro do dobro da metade do número 4",
     //(2 * 2 *(n/2))/2 -> considerando que n é um número
     answers: [
       { text: "2", correct: false},
       { text: "1", correct: false},
       { text: "4", correct: true},
       { text: "0", correct: false}
     ]
   },
   
   {
     question: "há duas pessoas na frente de uma pessoa, duas pessoas atras de uma pessoa e uma pessoa no meio. quantas pessoas há",
     answers: [
       { text: "há três pessoas", correct: true},
       { text: "há cinco pessoas", correct: false},
       { text: "há duas pessoas", correct: false},
       { text: "há quatro pessoas", correct: false}
     ]
   },

   {
    //avó
    question: "O que a mãe da sogra da esposa do seu irmão é minha?",
    answers: [
      { text: "avó", correct: true},
      { text: "irmã", correct: false},
      { text: "tia", correct: false},
      { text: "sobrimha", correct: false}
    ]
  },

  {
    question: "Você levantou às 8h para ir trabalhar; foi dormir às 7h. Quantas horas você dormiu?",
    answers: [
      { text: "8h", correct: false},
      { text: "1h", correct: true},
      { text: "24h", correct: false},
      { text: "2h", correct: false}
    ]
  },

  {
    question: "No autocarro que entrei havia 8 passageiros. Pouco depois, 3 pessoas desceram e duas entraram. Quantas pessoas há no autocarro?",
    answers: [
      { text: "9", correct: false},
      { text: "7", correct: false},
      { text: "8", correct: true},
      { text: "10", correct: false}
    ]
  },

  {
    /*
    Dizer “três oitos” é o mesmo que 888. É diferente de dizer “três oito”, que é o mesmo que 38. Repare que a palavra “oito” está no plural na primeira opção, e no singular na segunda.

Da mesma forma, dizer “três zero” é o mesmo que 30. É diferente de dizer “três zeros”, que é o mesmo que 000.

    */
    question: "Em qual alternativa há três oitos, três zero?",
    answers: [
      { text: "888000", correct: false},
      { text: "38000", correct: false},
      { text: "88830", correct: true},
      { text: "3830", correct: false}
    ]
  },

  {
    question: "Ana teve 5 filhas. A primeira chama-se Segunda, A segunda chama-se Terça, A terceira chama-se Quarta, A quarta chama-se Quinta, Qual é o nome da quinta.",
    answers: [
      { text: "Sabado", correct: false},
      { text: "Qual", correct: true},
      { text: "Sexta", correct: false},
      { text: "Domingo", correct: false}
    ]
  },

  {
    /*
    entrou 1, saiu 1, entrou 2, saiu 2, entrou 3, saiu 3, entrou 4, saiu 4, entrou 5.

    Se Alice não tiver que sair na última vez que entrou, ela
    saiu 4 vezes. No entanto, se no lugar onde ela entrou, ela teve que sair,
     o número de entradas e saídas é o mesmo, ou seja 5.
    */
    question: "Se Alice entrou 5 vezes, quantas vezes ela saiu?",
    answers: [
      { text: "5", correct: false},
      { text: "4", correct: true},
      { text: "6", correct: false},
      { text: "0", correct: false}
    ]
  },

 ]
 
