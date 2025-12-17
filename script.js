const steps = Array.from(document.querySelectorAll(".form-step"));
const nextBtns = document.querySelectorAll(".next-btn");
const prevBtns = document.querySelectorAll(".prev-btn");
const form = document.getElementById("multiStepForm");
const progressBar = document.getElementById("progressBar");

// Next Button Functionality
nextBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const currentStep = document.querySelector(".form-step.active");
        const inputs = currentStep.querySelectorAll("input");
        
        // Simple Validation
        let allValid = true;
        inputs.forEach(input => {
            if (!input.checkValidity()) {
                input.reportValidity();
                allValid = false;
            }
        });

        if (allValid) {
            changeStep(1);
            saveData(); // Autosave
            showSummary(); // Update Summary on last step
        }
    });
});

// Previous Button Functionality
prevBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        changeStep(-1);
    });
});

function changeStep(cursor) {
    let index = 0;
    const activeStep = document.querySelector(".form-step.active");
    index = steps.indexOf(activeStep);
    steps[index].classList.remove("active");
    index += cursor;
    steps[index].classList.add("active");
    
    // Update Progress Bar
    const progressPercent = ((index + 1) / steps.length) * 100;
    progressBar.style.width = progressPercent + "%";
}

// Autosave to LocalStorage
function saveData() {
    const data = {
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        fullname: document.getElementById("fullname").value
    };
    localStorage.setItem("formData", JSON.stringify(data));
}

// Show Summary in the final step
function showSummary() {
    const summaryDiv = document.getElementById("summary-details");
    summaryDiv.innerHTML = `
        <p><strong>Username:</strong> ${document.getElementById("username").value}</p>
        <p><strong>Email:</strong> ${document.getElementById("email").value}</p>
        <p><strong>Name:</strong> ${document.getElementById("fullname").value}</p>
    `;
}

// Form Submit
form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form Successfully Submitted!");
    localStorage.clear(); // Submit ke baad data clear kar dein
    location.reload();
});