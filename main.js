const QuizDb = [
    {
        Question: "Q1 : Who is founder of Pakistan",
        
            a: "Quiade Azam",
        b: "Allama Iqbal",
        c: " Liaquat Ali Khan",
        d: "Sir syed Ahmed khan",
        
         ans: "ans1",
    },
    {
        Question: "Q2 : Who is national poet of Pakistan",
        a: "Quiade Azam",
        b: "Allama Iqbal",
        c: " Liaquat Ali Khan",
        d: "Sir syed Ahmed khan",
        
         ans:"ans2" ,
    },
    {
        Question: "Q3 : Who was first PM of Pakistan",
        a: "Quiade Azam",
        b: "Allama Iqbal",
        c: " Liaquat Ali Khan",
        d: "Sir syed Ahmed khan",
        
         ans: "ans3",
    },
    {
        Question: "Q4 : Who is founder of AliGarh University",
        a: "Quiade Azam",
        b: "Allama Iqbal",
        c: " Liaquat Ali Khan",
        d: "Sir syed Ahmed khan",
         ans: "ans4",
    },
  
]
const questions = document.querySelector('.questions');
const option1 = document.querySelector('#option1');
const option2 = document.querySelector('#option2');
const option3 = document.querySelector('#option3');
const option4 = document.querySelector('#option4');
const Sumbit = document.querySelector('#Sumbit');
const answers = document.querySelectorAll('.Answer')
const Showscore = document.querySelector('#showscore')

let currentQuiz = 0;
let score = 0;

const LoadQuiz = () => {
    const questionList = QuizDb[currentQuiz];
    
    questions.innerText = questionList. Question;

    option1.innerText = questionList.a;
    option2.innerText = questionList.b;
    option3.innerText = questionList.c;
    option4.innerText = questionList.d;


}
LoadQuiz();

const getCheckAnswer = () => {
   let answer; 

   answers.forEach((curAnsElm) => {
    if(curAnsElm.checked){
        answer = curAnsElm.id;
    }
   });
   return answer;
}
 Sumbit.addEventListener( 'click' , () => {
    const checkedAnswer = getCheckAnswer();
    console.log(checkedAnswer);
    
    if(checkedAnswer === QuizDb[currentQuiz].ans){
        score++;
}

 currentQuiz++;

if(currentQuiz < QuizDb.length ){
    LoadQuiz();
}else{
    Showscore.innerHTML = `
    <h3> You scored ${score}/${ QuizDb.length} </h3>
    <button class="btn" onclick="location.reload()">Play again </button>`;
}
   Showscore.classList.remove('scorearea');
});
