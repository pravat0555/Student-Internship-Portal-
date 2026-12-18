
// Internship Data

const internships = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "Google",
        category: "Web Development",
        type: "Remote",
        duration: "3 Months",
        stipend: "₹15,000/month",
        icon: "G"
    },
    {
        id: 2,
        title: "UI/UX Designer",
        company: "Adobe",
        category: "Design",
        type: "Hybrid",
        duration: "2 Months",
        stipend: "₹12,000/month",
        icon: "A"
    },
    {
        id: 3,
        title: "Digital Marketing",
        company: "Flipkart",
        category: "Marketing",
        type: "On-site",
        duration: "3 Months",
        stipend: "₹10,000/month",
        icon: "F"
    },
    {
        id: 4,
        title: "Data Analyst",
        company: "Microsoft",
        category: "Data Science",
        type: "Remote",
        duration: "6 Months",
        stipend: "₹18,000/month",
        icon: "M"
    },
    {
        id: 5,
        title: "Java Developer",
        company: "Infosys",
        category: "Java Development",
        type: "On-site",
        duration: "4 Months",
        stipend: "₹12,000/month",
        icon: "I"
    },
    {
        id: 6,
        title: "React Developer",
        company: "Amazon",
        category: "Web Development",
        type: "Hybrid",
        duration: "3 Months",
        stipend: "₹20,000/month",
        icon: "A"
    }
];


// Load Saved Applications

let applications = JSON.parse(
    localStorage.getItem("internApplications")
) || [];

let selectedInternship = null;


// DARK AND LIGHT MODE

function toggleTheme() {

    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");

    localStorage.setItem("internTheme", isDark ? "dark" : "light");

    updateThemeButton();
}


// Update Theme Button

function updateThemeButton() {

    const button = document.getElementById("themeToggle");

    const isDark = document.body.classList.contains("dark-theme");

    button.innerHTML = isDark
        ? '☀ <span>Light Mode</span>'
        : '☾ <span>Dark Mode</span>';
}


// Load Previously Selected Theme

function loadTheme() {

    const savedTheme = localStorage.getItem("internTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }

    updateThemeButton();
}


// DISPLAY INTERNSHIPS

function displayInternships(data) {

    const grid = document.getElementById("internshipGrid");

    if (data.length === 0) {

        grid.innerHTML = `
            <div class="empty">
                <h3>No internships found!</h3>
                <p>Try another search or category.</p>
            </div>
        `;

        return;
    }

    grid.innerHTML = data.map(job => `

        <div class="card">

            <div class="company-logo">${job.icon}</div>

            <h3>${job.title}</h3>

            <p class="company">${job.company}</p>

            <div class="tags">
                <span class="tag">${job.category}</span>
                <span class="tag">${job.type}</span>
            </div>

            <div class="details">
                <span>◷ ${job.duration}</span>
                <span>${job.stipend}</span>
            </div>

            <button class="apply-btn"
                onclick="openModal(${job.id})">
                Apply Now →
            </button>

        </div>

    `).join("");
}


// SEARCH INTERNSHIPS

function searchInternships() {

    const search = document.getElementById(
        "searchInput"
    ).value.toLowerCase().trim();

    const category = document.getElementById(
        "categoryFilter"
    ).value;

    const type = document.getElementById(
        "typeFilter"
    ).value;

    const filtered = internships.filter(job => {

        const matchSearch =
            job.title.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search) ||
            job.category.toLowerCase().includes(search);

        const matchCategory =
            category === "All" || job.category === category;

        const matchType =
            type === "All" || job.type === type;

        return matchSearch && matchCategory && matchType;

    });

    displayInternships(filtered);
}


// FILTER INTERNSHIPS

function filterInternships() {
    searchInternships();
}


// LIVE SEARCH

document.getElementById("searchInput")
    .addEventListener("input", searchInternships);


// OPEN APPLICATION FORM

function openModal(id) {

    selectedInternship = internships.find(
        job => job.id === id
    );

    document.getElementById("jobTitle").value =
        selectedInternship.title;

    document.getElementById("applyModal").style.display =
        "flex";

    document.body.style.overflow = "hidden";
}


// CLOSE APPLICATION FORM

function closeModal() {

    document.getElementById("applyModal").style.display =
        "none";

    document.body.style.overflow = "";
}


// CLOSE MODAL WHEN CLICKING OUTSIDE

document.getElementById("applyModal")
    .addEventListener("click", function(e) {

        if (e.target === this) {
            closeModal();
        }

    });


// SUBMIT APPLICATION

document.getElementById("applicationForm")
    .addEventListener("submit", function(e) {

        e.preventDefault();

        if (!selectedInternship) return;

        const application = {

            title: selectedInternship.title,

            company: selectedInternship.company,

            name: document.getElementById(
                "studentName"
            ).value.trim(),

            email: document.getElementById(
                "studentEmail"
            ).value.trim(),

            phone: document.getElementById(
                "studentPhone"
            ).value.trim(),

            skills: document.getElementById(
                "studentSkills"
            ).value.trim(),

            date: new Date().toLocaleDateString(),

            status: "Pending"

        };


        // Save Application

        applications.push(application);

        localStorage.setItem(
            "internApplications",
            JSON.stringify(applications)
        );


        // Update Application Table

        displayApplications();


        // Reset Form

        this.reset();

        closeModal();

        selectedInternship = null;

        alert("Your application submitted successfully!");

    });


// DISPLAY APPLICATIONS

function displayApplications() {

    const table = document.getElementById(
        "applicationTable"
    );

    if (applications.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="4" class="no-data">
                    No applications yet.
                </td>
            </tr>
        `;

        return;
    }

    table.innerHTML = applications.map(app => `

        <tr>
            <td>${app.title}</td>
            <td>${app.company}</td>
            <td>${app.date}</td>
            <td>
                <span class="status">${app.status}</span>
            </td>
        </tr>

    `).join("");
}


// MOBILE NAVIGATION

function toggleMenu() {

    document.getElementById("navbar")
        .classList.toggle("active");

}


function closeMenu() {

    document.getElementById("navbar")
        .classList.remove("active");

}


// INITIALIZE PROJECT

loadTheme();

displayInternships(internships);

displayApplications();
