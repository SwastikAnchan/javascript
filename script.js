 const studentForm = document.getElementById("StudentForm");
      const studentList = document.getElementById("StudentList");
      const errorDiv = document.getElementById("errorDiv");

      const students = [];

      studentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const StudentId = document.getElementById("StudentId").value.trim();
        const StudentName = document.getElementById("StudentName").value.trim();
        const StudentAge = document.getElementById("StudentAge").value.trim();

        try {
          addStudent(StudentId, StudentName, StudentAge);
          displayStudents();
          errorDiv.textContent = "";
        } catch (error) {
          errorDiv.textContent = error.message;
        }

        studentForm.reset();
      });

      function addStudent(id, name, age) {
        if (!id || !name || !age) {
          throw new Error("All fields are required!");
        }

        if (isNaN(id) || Number(id) <= 0) {
          throw new Error("Student ID must be a positive number!");
        }

        if (!/^[A-Za-z\s]+$/.test(name)) {
          throw new Error("Student Name must contain letters and spaces only!");
        }

        if (isNaN(age) || age <= 0) {
          throw new Error("Age must be a positive number!");
        }

        const studentExists = students.some((student) => student.id === id);
        if (studentExists) {
          throw new Error("Student ID already exists!");
        }

        const student = {
          id,
          name,
          age: parseInt(age, 10),
        };

        students.push(student);
      }

      function displayStudents() {
        studentList.innerHTML = "";

        if (students.length === 0) {
          studentList.textContent = "No student records found.";
          return;
        }

        students.forEach((student) => {
          const li = document.createElement("li");
          li.textContent = `StudentID: ${student.id}, Student Name: ${student.name}, Student Age: ${student.age}`;
          studentList.appendChild(li);
        });
      }
displayStudents();