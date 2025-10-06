const courses = [
  {
    id: 1,
    title: "Medical Biochemistry",
    description: "Biochemical processes relevant to medicine and human health.",
    image: "https://images.pexels.com/photos/8326459/pexels-photo-8326459.jpeg",
    progress: 0,
    lessons: [
      "Introduction to Biomolecules",
      "Enzymes and Metabolism",
      "Carbohydrate Metabolism",
      "Lipid Metabolism",
      "Clinical Correlations"
    ]
  },
  {
    id: 2,
    title: "Biochemistry & Molecular Biology",
    description: "The molecular basis of life: DNA, proteins, RNA, and regulation.",
    image: "https://images.pexels.com/photos/8917462/pexels-photo-8917462.jpeg",
    progress: 0,
    lessons: [
      "DNA Structure & Function",
      "RNA & Transcription",
      "Protein Synthesis",
      "Gene Regulation",
      "Molecular Techniques"
    ]
  },
  {
    id: 3,
    title: "Biomedical Engineering",
    description: "Engineering applications in medicine and healthcare.",
    image: "https://images.pexels.com/photos/3912365/pexels-photo-3912365.jpeg",
    progress: 0,
    lessons: [
      "Intro to Biomedical Engineering",
      "Medical Imaging Technologies",
      "Biomaterials & Prosthetics",
      "Biomechanics & Rehabilitation",
      "Future Trends in Healthcare Tech"
    ]
  }
];


// On index page: render course cards
if (document.getElementById("course-list")) {
  const courseList = document.getElementById("course-list");
  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = `
      <img src="${course.image}" alt="${course.title}" class="course-image">
      <div class="card-content">
        <h2>${course.title}</h2>
        <p>${course.description}</p>
        <div class="progress-bar">
          <div class="progress" style="width: ${course.progress}%;"></div>
        </div>
        <p class="progress-text">${course.progress}% Complete</p>
        <button onclick="viewCourse(${course.id})">View Details</button>
      </div>
    `;
    courseList.appendChild(card); // ✅ this line actually uses courseList
  });
}



// Store selected course in localStorage and go to course page
function viewCourse(id) {
  localStorage.setItem("selectedCourse", id);
  window.location.href = "course.html";
}

// On course detail page: render details
if (document.getElementById("course-details")) {
  const id = localStorage.getItem("selectedCourse");
  const course = courses.find(c => c.id == id);
  if (course) {
    const detailDiv = document.getElementById("course-details");
    detailDiv.innerHTML = `
      <h2>${course.title}</h2>
      <p>${course.description}</p>
      <h3>Lessons:</h3>
      <ul>
        ${course.lessons.map(lesson => `<li>${lesson}</li>`).join("")}
      </ul>
    `;

    const btn = document.getElementById("complete-btn");
    btn.addEventListener("click", () => {
      alert(`✅ ${course.title} marked as completed!`);
    });
  }
}

