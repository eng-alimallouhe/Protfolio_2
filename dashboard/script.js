document.addEventListener("DOMContentLoaded", () => {
  fetch('data.php')
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        alert("Error: " + data.error);
        return;
      }

      const projectBody = document.querySelector("#projects-table tbody");
      const skillBody = document.querySelector("#skills-table tbody");
      const contactBody = document.querySelector("#contacts-table tbody");

      projectBody.innerHTML = "";
      skillBody.innerHTML = "";
      contactBody.innerHTML = "";

      // Populate Projects
      data.projects.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${escapeHtml(p.title)}</td>
          <td>${escapeHtml(p.description)}</td>
          <td><a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer">Link</a></td>
          <td>
            <button 
              class="edit-project-btn" 
              data-id="${p.id}" 
              data-title="${escapeHtml(p.title)}" 
              data-description="${escapeHtml(p.description)}" 
              data-link="${escapeHtml(p.link)}"
            >
              <span class="material-icons" title="Edit">edit</span>
            </button>
            <button 
              class="delete-project-btn" 
              data-id="${p.id}">
              <span class="material-icons" title="Delete">delete</span>
            </button>
          </td>
        `;
        projectBody.appendChild(row);
      });

      // Populate Skills
      data.skills.forEach(s => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${escapeHtml(s.name)}</td>
          <td>${escapeHtml(s.level)}</td>
          <td>
            <button 
              class="edit-skill-btn" 
              data-id="${s.id}" 
              data-name="${escapeHtml(s.name)}" 
              data-level="${escapeHtml(s.level)}"
            >
              <span class="material-icons" title="Edit">edit</span>
            </button>
            <button 
              class="delete-skill-btn" 
              data-id="${s.id}">
              <span class="material-icons" title="Delete">delete</span>
            </button>
          </td>
        `;
        skillBody.appendChild(row);
      });

      // Populate Contacts
      for (const [key, value] of Object.entries(data.contacts)) {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${escapeHtml(key)}</td>
          <td>${escapeHtml(value)}</td>
          <td>
            <button 
              class="edit-contact-btn" 
              data-key="${escapeHtml(key)}" 
              data-value="${escapeHtml(value)}"
            >
              <span class="material-icons" title="Edit">edit</span>
            </button>
            <button 
              class="delete-contact-btn" 
              data-key="${escapeHtml(key)}">
              <span class="material-icons" title="Delete">delete</span>
            </button>
          </td>
        `;
        contactBody.appendChild(row);
      }
    })
    .catch(err => {
      console.error("Fetch error:", err);
      alert("Failed to load data.");
    });


  // Event delegation for edit buttons
  document.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
  
    // تعديل أزرار التعديل (موجود لديك)
    if (btn.classList.contains('edit-project-btn')) {
      showEditProject({
        id: btn.dataset.id,
        title: btn.dataset.title,
        description: btn.dataset.description,
        link: btn.dataset.link
      });
    }
    else if (btn.classList.contains('edit-skill-btn')) {
      showEditSkill({
        id: btn.dataset.id,
        name: btn.dataset.name,
        level: btn.dataset.level
      });
    }
    else if (btn.classList.contains('edit-contact-btn')) {
      showEditContact(btn.dataset.key, btn.dataset.value);
    }
  
    // أزرار الحذف
    else if (btn.classList.contains('delete-project-btn')) {
      if(confirm('Are you sure you want to delete this project?')) {
        deleteItem('delete_project', { id: btn.dataset.id });
      }
    }
    else if (btn.classList.contains('delete-skill-btn')) {
      if(confirm('Are you sure you want to delete this skill?')) {
        deleteItem('delete_skill', { id: btn.dataset.id });
      }
    }
    else if (btn.classList.contains('delete-contact-btn')) {
      if(confirm('Are you sure you want to delete this contact method?')) {
        deleteItem('delete_contact', { key: btn.dataset.key });
      }
    }
  });
  


  // Add Project
  document.getElementById('project-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    formData.append('action', 'add_project');

    fetch('actions.php', {
      method: 'POST',
      body: formData
    }).then(res => res.json())
      .then(data => {
        if (data.success) {
          alert("Added successfully!");
          this.reset();
          hideForm('project-form');
          location.reload();
        } else {
          alert("Failed: " + (data.error || 'An error occurred'));
        }
      });
  });

  // Add Skill
  document.getElementById('skill-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    formData.append('action', 'add_skill');

    fetch('actions.php', {
      method: 'POST',
      body: formData
    }).then(res => res.json())
      .then(data => {
        if (data.success) {
          alert("Added successfully!");
          this.reset();
          hideForm('skill-form');
          location.reload();
        } else {
          alert("Failed: " + (data.error || 'An error occurred'));
        }
      });
  });

  // Add Contact
  document.getElementById('contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    formData.append('action', 'add_contact');

    fetch('actions.php', {
      method: 'POST',
      body: formData
    }).then(res => res.json())
      .then(data => {
        if (data.success) {
          alert("Added successfully!");
          this.reset();
          hideForm('contact-form');
          location.reload();
        } else {
          alert("Failed: " + (data.error || 'An error occurred'));
        }
      });
  });


  // Edit Project
  document.getElementById('edit-project-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    formData.append('action', 'edit_project');

    fetch('actions.php', {
      method: 'POST',
      body: formData
    }).then(res => res.json())
      .then(data => {
        if (data.success) {
          alert("Edit successful");
          hideForm('edit-project-section');
          location.reload();
        } else {
          alert("Edit failed");
        }
      });
  });

  // Edit Skill
  document.getElementById('edit-skill-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    formData.append('action', 'edit_skill');

    fetch('actions.php', {
      method: 'POST',
      body: formData
    }).then(res => res.json())
      .then(data => {
        if (data.success) {
          alert("Edit successful");
          hideForm('edit-skill-section');
          location.reload();
        } else {
          alert("Edit failed");
        }
      });
  });

  // Edit Contact
  document.getElementById('edit-contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    formData.append('action', 'edit_contact');

    fetch('actions.php', {
      method: 'POST',
      body: formData
    }).then(res => res.json())
      .then(data => {
        if (data.success) {
          alert("Edit successful");
          hideForm('edit-contact-section');
          location.reload();
        } else {
          alert("Edit failed");
        }
      });
  });

});


// Helper functions
function escapeHtml(text) {
  if (!text) return "";
  return text.replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;")
             .replace(/"/g, "&quot;")
             .replace(/'/g, "&#039;");
}

function toggleForm(formId) {
  const form = document.getElementById(formId);
  if (form) form.classList.toggle('hidden');
}

function hideForm(formId) {
  const form = document.getElementById(formId);
  if (form) form.classList.add('hidden');
}

function showEditProject(project) {
  const form = document.getElementById('edit-project-form');
  const section = document.getElementById('edit-project-section');
  form.id.value = project.id;
  form.title.value = project.title;
  form.description.value = project.description;
  form.link.value = project.link;
  section.style.display = 'block';
}

function showEditSkill(skill) {
  const form = document.getElementById('edit-skill-form');
  const section = document.getElementById('edit-skill-section');
  form.id.value = skill.id;
  form.name.value = skill.name;
  form.level.value = skill.level;
  section.style.display = 'block';
}

function showEditContact(key, value) {
  const form = document.getElementById('edit-contact-form');
  const section = document.getElementById('edit-contact-section');
  form.key.value = key;
  form.value.value = value;
  section.style.display = 'block';
}



//Cancel adding project button event listener
//cancel-project-button

document.getElementById('cancel-project-button')?.addEventListener('click', () => {
  hideForm('project-form');
});

//Cancel adding skill button event listener
document.getElementById('cancel-skill-button')?.addEventListener('click', () => {
  hideForm('skill-form');
});


//Cancel adding contact button event listener
document.getElementById('cancel-contact-button')?.addEventListener('click', () => {
  hideForm('contact-form');
});



function deleteItem(action, data) {
  const formData = new FormData();
  formData.append('action', action);

  for (const key in data) {
    formData.append(key, data[key]);
  }

  fetch('actions.php', {
    method: 'POST',
    body: formData
  })
  .then(res => res.json())
  .then(response => {
    if(response.success) {
      alert('Deleted successfully!');
      location.reload();
    } else {
      alert('Failed to delete: ' + (response.error || 'Unknown error'));
    }
  })
  .catch(() => alert('Network error.'));
}