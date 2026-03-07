const loadDiv = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(json => {
            displayLessons(json.data)
        })
}

const displayLessons = (lessons) => {
    const lessonContainer = document.getElementById("lesson-container");
    lessonContainer.innerHTML = "";

    lessons.forEach(lesson => {
        // Create and append lesson elements here
        const lessonDiv = document.createElement("div");
        lessonDiv.innerHTML = `
        <button class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i>Lesson-${lesson.level_no}</button>
        `;
        lessonContainer.appendChild(lessonDiv);
    });
}
loadDiv()