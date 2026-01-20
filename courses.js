const coursesContainer = document.getElementById("courses");

async function loadCourses() {
  const { data, error } = await supabaseClient
    .from("courses")
    .select("*");

  if (error) {
    console.error(error);
    return;
  }

  coursesContainer.innerHTML = "";

  data.forEach(course => {
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <strong>Price: €${course.price}</strong>
      <hr>
    `;
    coursesContainer.appendChild(div);
  });
}

loadCourses();
