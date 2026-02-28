let addfrom = document.querySelector(".add-task-form");
let openFrom = document.querySelector(".add-new-task");
let closeForm = document.querySelector(".close-add-task-form");
let blueBack = document.querySelector(".blur-back");

function openCloseTask() {
  openFrom.addEventListener("click", () => {
    addfrom.style.display = "flex";
    blueBack.style.display = "block";

    gsap.fromTo(
      addfrom,
      { y: 300, opacity: 0, scale: 0.5 }, // start
      { y: 0, opacity: 1, scale: 1, duration: 0.5 } // end
    );
  });

  closeForm.addEventListener("click", () => {
    gsap.to(addfrom, {
      y: 300,
      duration: 0.5,
      opacity: 0,
      scale: 0.5,
      onComplete: () => {
        addfrom.style.display = "none";
        blueBack.style.display = "none";
      },
    });
  });
}
openCloseTask();

let headingInput = document.querySelector(".heading-input");
let taskDetailArea = document.querySelector("#task-detail-area");
let addTask = document.querySelector(".add");
let date = document.querySelector("#date");
let taskName = document.querySelector("#meun-center");
let section = document.querySelector(".section-in");
function addTaskFun() {
  // 1. Load tasks from localStorage if available
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // Run render once at start to show saved tasks
  renderTasks();

  addTask.addEventListener("click", () => {
    if (
      headingInput.value.trim() !== "" &&
      taskDetailArea.value.trim() !== "" &&
      date.value.trim() !== ""
    ) {
      var task = {
        head: headingInput.value,
        para: taskDetailArea.value,
        date: date.value,
      };
      tasks.push(task);

      // 2. Save updated tasks into localStorage
      localStorage.setItem("tasks", JSON.stringify(tasks));

      console.log(tasks);
      renderTasks();
      headingInput.value = "";
      taskDetailArea.value = "";
      gsap.to(addfrom, {
        y: 300,
        duration: 0.5,
        opacity: 0,
        scale: 0.5,
        onComplete: () => {
          addfrom.style.display = "none";
          blueBack.style.display = "none";
        },
      });
    } else {
      alert("Write heading or detail of task or due date");
    }
  });

  function renderTasks() {
    var clutter = "";
    tasks.forEach((task, index) => {
      clutter += ` 
        <div class="inner-meun-center" data-index="${index}">
          <h3>${task.head}</h3>
        </div>`;
    });
    taskName.innerHTML = clutter;

    // attach event listener to each task
    document.querySelectorAll(".inner-meun-center").forEach((el) => {
      el.addEventListener("click", () => {
        let i = el.getAttribute("data-index");
        let task = tasks[i];

        var clutterTwo = ` 
          <h1>${task.head}</h1>
          <div class="task-detail-text">
            <p>${task.para}</p>
          </div>
          <div class="due-date"><h4>Due Date : ${task.date}</h4></div>
          <!-- From Uiverse.io by KINGFRESS -->
          <button class="delete-button" data-index="${i}">
            <span class="span-mother">
              <span>D</span>
              <span>e</span>
              <span>l</span>
              <span>e</span>
              <span>t</span>
              <span>e</span>
            </span>
            <span class="span-mother2">
              <span>D</span>
              <span>e</span>
              <span>l</span>
              <span>e</span>
              <span>t</span>
              <span>e</span>
            </span>
          </button>`;

        section.innerHTML = clutterTwo;

        // 3. Add delete functionality (update localStorage too)
        document
          .querySelector(".delete-button")
          .addEventListener("click", () => {
            tasks.splice(i, 1); // remove from array
            localStorage.setItem("tasks", JSON.stringify(tasks)); // save updated
            renderTasks(); // refresh list
            section.innerHTML = ""; // clear details
          });
      });
    });
  }
}
addTaskFun();
