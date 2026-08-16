/* ===========================================
   AI Resume & ATS Optimizer
   script.js
=========================================== */
// Store latest AI response
let analysisData = {};
let atsChart;
let skillsChart;
document.addEventListener("DOMContentLoaded", () => {

    // ===========================
    // DOM Elements
    // ===========================

    const resumeForm = document.getElementById("resumeForm");
    const loadingSection = document.getElementById("loadingSection");

    const atsProgress = document.getElementById("atsProgress");

    const summary = document.getElementById("summary");

    const matchingSkills = document.getElementById("matchingSkills");
    const missingSkills = document.getElementById("missingSkills");

    const strengths = document.getElementById("strengths");
    const weaknesses = document.getElementById("weaknesses");

    const suggestions = document.getElementById("suggestions");

    const improvedResume = document.getElementById("improvedResume");

    const fileInput = document.getElementById("resume");
    const jobDescription = document.getElementById("jobDescription");
    const downloadReport = document.getElementById("downloadReport");

    // ===========================
    // Show Resume Name
    // ===========================

    fileInput.addEventListener("change", () => {

        if (fileInput.files.length > 0) {

            alert("Resume Selected:\n\n" + fileInput.files[0].name);

        }

    });

    // ===========================
    // Submit Form
    // ===========================

    resumeForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (fileInput.files.length === 0) {

            alert("Please upload your resume.");
            return;

        }

        if (jobDescription.value.trim() === "") {

            alert("Please paste the Job Description.");
            return;

        }

        loadingSection.classList.remove("d-none");

        const formData = new FormData();

        formData.append("resume", fileInput.files[0]);
        formData.append("job_description", jobDescription.value);

        fetch("/analyze", {

            method: "POST",
            body: formData

        })

        .then(async response => {

            if (!response.ok) {

                throw new Error("Server Error");

            }

            return response.json();

        })

        .then(data => {
            analysisData = data;
            document.getElementById("cardScore").innerText =
    data.ats_score + "%";

document.getElementById("cardMatch").innerText =
    data.matching_skills.length;

document.getElementById("cardMissing").innerText =
    data.missing_skills.length;

document.getElementById("cardSuggestions").innerText =
    data.suggestions.length;
            createCharts(data);
            createSkillProgress(data);

            console.log("AI Response:", data);

            loadingSection.classList.add("d-none");

            // ATS Score

            animateATS(data.ats_score || 0);

            // Summary

            summary.innerText = data.summary || "";

            // =====================
            // Matching Skills
            // =====================

            matchingSkills.innerHTML = "";

            if (data.matching_skills) {

                data.matching_skills.forEach(skill => {

                    const li = document.createElement("li");
                    li.innerHTML = "✅ " + skill;
                    matchingSkills.appendChild(li);

                });

            }

            // =====================
            // Missing Skills
            // =====================

            missingSkills.innerHTML = "";

            if (data.missing_skills) {

                data.missing_skills.forEach(skill => {

                    const li = document.createElement("li");
                    li.innerHTML = "❌ " + skill;
                    missingSkills.appendChild(li);

                });

            }

            // =====================
            // Strengths
            // =====================

            strengths.innerHTML = "";

            if (data.improved_resume &&
    data.improved_resume.length > 0) {

    improvedResume.value =
        data.improved_resume.join("\n\n");

} else {

    improvedResume.value =
        "No improved resume generated.";

}

            // =====================
            // Weaknesses
            // =====================

            weaknesses.innerHTML = "";

            if (data.weaknesses) {

                data.weaknesses.forEach(item => {

                    const li = document.createElement("li");
                    li.innerHTML = "⚠️ " + item;
                    weaknesses.appendChild(li);

                });

            }

            // =====================
            // Suggestions
            // =====================

            suggestions.innerHTML = "";

            if (data.suggestions) {

                data.suggestions.forEach(item => {

                    const li = document.createElement("li");
                    li.innerHTML = "✔ " + item;
                    suggestions.appendChild(li);

                });

            }

            // =====================
            // Improved Resume
            // =====================

            if (data.strengths) {

                improvedResume.value = data.strengths.join("\n\n");

            } else {

                improvedResume.value = "";

            }

            document.getElementById("results").scrollIntoView({

                behavior: "smooth"

            });

        })

        .catch(error => {

            loadingSection.classList.add("d-none");

            console.error(error);

            alert("Something went wrong while analyzing the resume.");

        });

    });

    // ===========================
    // ATS Animation
    // ===========================

    function animateATS(score) {

        let current = 0;

        atsProgress.style.width = "0%";
        atsProgress.innerHTML = "0%";

        const interval = setInterval(() => {

            current++;

            atsProgress.style.width = current + "%";
            atsProgress.innerHTML = current + "%";

            if (current >= score) {

                clearInterval(interval);

            }

        }, 20);

    }


// ===========================
// Download PDF Report
// ===========================

downloadReport.addEventListener("click", () => {

    if (!analysisData.ats_score) {

        alert("Please analyze the resume first.");

        return;

    }

    fetch("/download-report", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(analysisData)

    })

    .then(response => response.blob()) 

    .then(blob => {

        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = url;
        a.download = "ATS_Report.pdf";

        document.body.appendChild(a);

        a.click();

        a.remove();

        window.URL.revokeObjectURL(url);

    });

});
});
function createCharts(data){

    const atsCtx=document.getElementById("atsChart");

    if(atsChart){
        atsChart.destroy();
    }

    atsChart=new Chart(atsCtx,{

        type:"doughnut",

        data:{
            labels:["ATS Score","Remaining"],

            datasets:[{

                data:[
                    data.ats_score,
                    100-data.ats_score
                ]

            }]
        }

    });

    const skillsCtx=document.getElementById("skillsChart");

    if(skillsChart){
        skillsChart.destroy();
    }

    skillsChart=new Chart(skillsCtx,{

        type:"pie",

        data:{

            labels:["Matching","Missing"],

            datasets:[{

                data:[

                    data.matching_skills.length,

                    data.missing_skills.length

                ]

            }]

        }

    });

}

function createSkillProgress(data) {

    const container = document.getElementById("skillProgressContainer");

    container.innerHTML = "";

    // Matching Skills
    data.matching_skills.forEach(skill => {

        container.innerHTML += `
            <div class="mb-3">

                <div class="d-flex justify-content-between">
                    <strong>${skill}</strong>
                    <span class="text-success">100%</span>
                </div>

                <div class="progress">

                    <div
                        class="progress-bar bg-success"
                        style="width:100%">
                    </div>

                </div>

            </div>
        `;

    });

    // Missing Skills
    data.missing_skills.forEach(skill => {

        container.innerHTML += `
            <div class="mb-3">

                <div class="d-flex justify-content-between">
                    <strong>${skill}</strong>
                    <span class="text-danger">0%</span>
                </div>

                <div class="progress">

                    <div
                        class="progress-bar bg-danger"
                        style="width:0%">
                    </div>

                </div>

            </div>
        `;

    });

}
/* ===========================================
   Dark Mode
=========================================== */

const darkButton = document.createElement("button");

darkButton.innerHTML = "🌙";

darkButton.style.position = "fixed";
darkButton.style.right = "20px";
darkButton.style.bottom = "20px";
darkButton.style.width = "55px";
darkButton.style.height = "55px";
darkButton.style.borderRadius = "50%";
darkButton.style.border = "none";
darkButton.style.cursor = "pointer";
darkButton.style.fontSize = "22px";
darkButton.style.background = "#2563eb";
darkButton.style.color = "#fff";
darkButton.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
darkButton.style.zIndex = "999";

document.body.appendChild(darkButton);

let dark = false;

darkButton.onclick = () => {

    dark = !dark;

    if (dark) {

        document.body.style.background = "#0f172a";
        document.body.style.color = "#fff";

        document.querySelectorAll(".card").forEach(card => {

            card.style.background = "#1e293b";
            card.style.color = "#fff";

        });

        document.querySelectorAll(".feature-card").forEach(card => {

            card.style.background = "#1e293b";
            card.style.color = "#fff";

        });

        darkButton.innerHTML = "☀️";

    }

    else {

        location.reload();

    }

};