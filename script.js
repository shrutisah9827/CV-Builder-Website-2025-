document.getElementById("generate-btn").addEventListener("click", function () {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const summary = document.getElementById("summary").value;
  const experience = document.getElementById("experience").value;
  const education = document.getElementById("education").value;
  const skills = document.getElementById("skills").value;

  const cvContent = `
        <h3>${name}</h3>
        <p>Email: ${email} | Phone: ${phone}</p>
        <h4>Professional Summary</h4>
        <p>${summary}</p>
        <h4>Work Experience</h4>
        <p>${experience.replace(/\n/g, "<br>")}</p>
        <h4>Education</h4>
        <p>${education.replace(/\n/g, "<br>")}</p>
        <h4>Skills</h4>
        <p>${skills}</p>
    `;

  document.getElementById("cv-content").innerHTML = cvContent;
  document.getElementById("download-btn").style.display = "block";
});

// Basic PDF download (requires jsPDF library; add <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script> to HTML)
document.getElementById("download-btn").addEventListener("click", function () {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text(document.getElementById("cv-content").innerText, 10, 10);
  doc.save("cv.pdf");
});
