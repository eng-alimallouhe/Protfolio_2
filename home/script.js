// assets/js/main.js
document.addEventListener("DOMContentLoaded", () => {
    fetch("./public-data.php")
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          console.error("خطأ:", data.error);
          return;
        }
  
        const projects = document.getElementById("projects");
        data.projects.forEach(p => {
          const div = document.createElement("div");
          div.className = "project";
          div.innerHTML = `
            <a href="${p.link}" target="_blank">
              <h3>${p.title}</h3>
              <p>${p.description}</p>
            </a>
          `;
          projects.appendChild(div);
        });
  
        const skills = document.getElementById("skills");
        data.skills.forEach(s => {
          const div = document.createElement("div");
          div.className = "skill";
          div.innerHTML = 
          `
            <p>${s.level}</p>
            <p>${s.name}</p>
          `;
          skills.appendChild(div);
        });
  
        const contacts = document.querySelector(".social-media");
        data.contacts.forEach(c => {
          const div = document.createElement("div");
          div.className = "social-media-item";
          div.innerHTML = `
            <span class="material-icons">${c.icon || 'link'}</span>
            <a href="${c.contact_value}" target="_blank">${c.contact_key}</a>
          `;
          contacts.appendChild(div);
        });

      })
      .catch(err => {
        console.error("فشل في جلب البيانات:", err);
      });
  });
  