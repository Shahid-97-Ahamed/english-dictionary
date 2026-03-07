// Fetch data from the API and display it in the lesson container
const loadDiv = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(json => {
            displayLessons(json.data)
        })
}

const loadLessonWords = (id) =>{
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then(res => res.json())
    .then(data => {
        displayLessonWords(data.data)
    })
   
} 

const displayLessonWords = (words) => {
    const lessonWordContainer = document.getElementById("lessonWord");
    lessonWordContainer.innerHTML = "";
    if(words.length == 0){
        lessonWordContainer.innerHTML = `
            <div class="w-11/12  mx-auto text-center col-span-full space-y-4">
                <img class="mx-auto" src="./assets/alert-error.png" alt="">
                <p class="font-medium text-xl text-gray-400 "> এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h4 class="text-4xl font-bold bangla-font">নেক্সট Lesson এ যান</h4>
            </div>
        `;
        return;
    }
    words.forEach(word => {
        const wordDiv = document.createElement("div");
        wordDiv.innerHTML = `   <div class="text-center bg-white  rounded-xl shadow-sm  py-12 px-6 space-y-4">
        <h2 class="font-bold text-4xl">${word.word}</h2>
        <p class="font-semibold">Meaning/ Pronunciation</p>
        <div class="font-bold text-2xl bangla-font">"${word.meaning? word.meaning : 'Meaning not available'}/${word.pronunciation? word.pronunciation : 'Pronunciation not available'}"</div>
        <div class="flex justify-between items-center">
            <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80] "><i class="fa-solid fa-circle-info"></i></button>
            <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
        </div>
       </div>`;
        lessonWordContainer.appendChild(wordDiv);
        // console.log(word)
    })
    // console.log(words)
}

const displayLessons = (lessons) => {
    const lessonContainer = document.getElementById("lesson-container");
    lessonContainer.innerHTML = "";

    lessons.forEach(lesson => {
        // Create and append lesson elements here
        const lessonDiv = document.createElement("div");
        lessonDiv.innerHTML = `
        <button onclick="loadLessonWords(${lesson.level_no})" class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i>Lesson-${lesson.level_no}</button>
        `;
        lessonContainer.appendChild(lessonDiv);
    });
}
loadDiv()