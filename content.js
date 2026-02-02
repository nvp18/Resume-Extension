// content.js
window.addEventListener("load", () => {
  // 1. Create the panel
  const panel = document.createElement("div");
  panel.id = "resume-tailor-panel";
  panel.style.position = "fixed";
  panel.style.top = "50px";
  panel.style.right = "0";
  panel.style.width = "300px";
  panel.style.height = "400px";
  panel.style.backgroundColor = "#f8f9fa";
  panel.style.borderLeft = "2px solid #0b6cff";
  panel.style.boxShadow = "0 0 10px rgba(0,0,0,0.2)";
  panel.style.zIndex = "10000";
  panel.style.padding = "15px";
  panel.style.overflowY = "auto";
  panel.style.fontFamily = "Arial, sans-serif";
  
  // 2. Add content to the panel
  panel.innerHTML = `
    <h3 style="margin-top:0; color:#0b6cff;">Resume Tailor</h3>
    <p id="job-title">Job Title: Loading...</p>
    <button id="generate-resume-btn" style="
        padding:10px; 
        width:100%; 
        margin-top:10px; 
        background-color:#0b6cff; 
        color:white; 
        border:none; 
        border-radius:5px;
        cursor:pointer;
      ">
      Generate Resume
    </button>
    <div id="resume-output" style="margin-top:15px;"></div>
  `;

  document.body.appendChild(panel);

  // 3. Get job info
  const jobTitle = document.querySelector('h1')?.innerText || "N/A";
  const jobDescription = document.querySelector('.content')?.innerText || "N/A";

  document.getElementById("job-title").innerText = `Job Title: ${jobTitle}`;

  // 4. Button click → call background script or API
  document.getElementById("generate-resume-btn").addEventListener("click", () => {
    const output = document.getElementById("resume-output");
    output.innerText = "Generating resume...";

    // Simulate API call
    setTimeout(() => {
      output.innerText = `AI Resume for "${jobTitle}" generated!`;
      // Later: replace with real LLM API call
    }, 1500);
  });
});
