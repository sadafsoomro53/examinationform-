// Function to add a new form field dynamically
function addField(type) {
  const formFields = document.getElementById("formFields");
  let newField;

  switch (type) {
    case "text":
      newField = document.createElement("input");
      newField.type = "text";
      newField.placeholder = "Enter text";
      break;

    case "email":
      newField = document.createElement("input");
      newField.type = "email";
      newField.placeholder = "Enter email";
      break;

    case "dropdown":
      newField = document.createElement("select");
      const defaultOption = document.createElement("option");
      defaultOption.value = "";
      defaultOption.text = "Select Exam Type";
      newField.appendChild(defaultOption);

      const options = ["Midterm", "Final", "Quiz"];
      for (let i = 0; i < options.length; i++) {
        const opt = document.createElement("option");
        opt.value = options[i];
        opt.text = options[i];
        newField.appendChild(opt);
      }
      break;

    case "number":
      newField = document.createElement("input");
      newField.type = "number";
      newField.placeholder = "Enter score";
      newField.min = "0";
      newField.max = "100";
      break;

    default:
      console.error("Unknown field type");
      return;
  }

  // Add class for styling
  newField.classList.add("form-element");
  formFields.appendChild(newField);
}

// Validation on Submit
document.getElementById("dynamicForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const fields = document.querySelectorAll(".form-element");
  let isValid = true;

  // Clear previous error messages
  document.querySelectorAll(".error-message").forEach(el => el.remove());

  try {
    fields.forEach(field => {
      field.classList.remove("invalid");

      // Validate Text Field
      if (field.type === "text") {
        if (field.value.trim() === "") {
          throw new Error("Text field cannot be empty");
        }
      }

      // Validate Email Field
      if (field.type === "email") {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(field.value.trim())) {
          throw new Error("Please enter a valid email");
        }
      }

      // Validate Dropdown
      if (field.tagName === "SELECT") {
        if (field.value === "") {
          throw new Error("Please select an exam type");
        }
      }

      // Validate Number Field
      if (field.type === "number") {
        const value = parseInt(field.value);
        if (isNaN(value) || value < 0 || value > 100) {
          throw new Error("Score must be a number between 0 and 100");
        }
      }
    });

    alert("Form submitted successfully!");
  } catch (error) {
    isValid = false;
    highlightError(error.message);
  }
});

// Function to highlight errors
function highlightError(message) {
  const fields = document.querySelectorAll(".form-element");

  fields.forEach(field => {
    if (
      (field.type === "text" && field.value.trim() === "") ||
      (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) ||
      (field.tagName === "SELECT" && field.value === "") ||
      (field.type === "number" && (isNaN(parseInt(field.value)) || parseInt(field.value) < 0 || parseInt(field.value) > 100))
    ) {
      field.classList.add("invalid");

      // Show custom error message below field
      const errorMsg = document.createElement("div");
      errorMsg.classList.add("error-message");
      errorMsg.textContent = message;
      field.insertAdjacentElement("afterend", errorMsg);
    }
  });
}
