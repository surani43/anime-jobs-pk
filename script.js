function openJob(type) {
    document.getElementById("jobs").classList.remove("hidden");

    if (type === "it") {
        jobTitle.innerText = "IT Software Developer";
        jobDesc.innerText = "Work on web & mobile apps. Salary: 80,000 PKR";
    }

    if (type === "medical") {
        jobTitle.innerText = "Medical Assistant";
        jobDesc.innerText = "Assist doctors in clinics. Salary: 60,000 PKR";
    }

    if (type === "teaching") {
        jobTitle.innerText = "School Teacher";
        jobDesc.innerText = "Teach students. Salary: 50,000 PKR";
    }

    if (type === "govt") {
        jobTitle.innerText = "Government Clerk";
        jobDesc.innerText = "Office work. Salary: 45,000 PKR";
    }
}

function openForm() {
    document.getElementById("form").classList.remove("hidden");
}
