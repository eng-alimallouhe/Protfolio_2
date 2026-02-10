<?php
session_start();
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header("Location: ../login/login.html");
    exit;
}
?>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>لوحة التحكم</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
</head>
<body>

<header>
    <button class="logout-btn" onclick="window.location.href='../includes/log-out.php'">Log out</button>
</header>

<!-- Projects -->
<section>
    <h2>Projects</h2>
    <table id="projects-table">
        <thead>
            <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Link</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody></tbody>
    </table>
    <button class="toggle-form-btn" onclick="toggleForm('project-form')">Add New Project</button>
    <form id="project-form" class="hidden">
        <input type="text" name="title" placeholder="Project Title" required>
        <input type="text" name="description" placeholder="Project Description" required>
        <input type="url" name="link" placeholder="Project Link" required>
        <div class="button-group">
            <button type="submit" class="submit-btn">Add</button>
            <button type="button" class="cancel-btn" onclick="hideForm('project-form')">Cancel</button>
        </div>
    </form>
</section>

<section id="edit-project-section" class="hidden">
  <h2>Edit Project</h2>
  <form id="edit-project-form">
    <input type="hidden" name="id">
    <input type="text" name="title" placeholder="Project Title" required>
    <input type="text" name="description" placeholder="Project Description" required>
    <input type="url" name="link" placeholder="Project Link" required>
    <button type="submit">Save Changes</button>
  </form>
</section>

<!-- Skills -->
<section>
    <h2>Skills</h2>
    <table id="skills-table">
        <thead>
            <tr>
                <th>Skill</th>
                <th>Level</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody></tbody>
    </table>
    <button class="toggle-form-btn" onclick="toggleForm('skill-form')">Add Skill</button>
    <form id="skill-form" class="hidden">
        <input type="text" name="name" placeholder="Skill Name" required>
        <input type="text" name="level" placeholder="Level" required>
        <div class="button-group">
            <button type="submit" class="submit-btn">Add</button>
            <button type="button" class="cancel-btn" onclick="hideForm('project-form')">Cancel</button>
        </div>
    </form>
</section>

<section id="edit-skill-section" class="hidden">
  <h2>Edit Skill</h2>
  <form id="edit-skill-form">
    <input type="hidden" name="id">
    <input type="text" name="name" placeholder="Skill Name" required>
    <input type="text" name="level" placeholder="Level" required>
    <button type="submit">Save Changes</button>
  </form>
</section>

<!-- Contacts -->
<section>
    <h2>Contact Methods</h2>
    <table id="contacts-table">
        <thead>
            <tr>
                <th>Type</th>
                <th>Value</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody></tbody>
    </table>
    <button class="toggle-form-btn" onclick="toggleForm('contact-form')">Add Contact</button>
    <form id="contact-form" class="hidden">
        <input type="text" name="key" placeholder="Contact Type (e.g., email)" required>
        <input type="text" name="value" placeholder="Value (e.g., example@email.com)" required>
        <input type="text" name="icon" placeholder="Icon (e.g., email)" required>
        <div class="button-group">
            <button type="submit" class="submit-btn">Add</button>
            <button type="button" class="cancel-btn" onclick="hideForm('project-form')">Cancel</button>
        </div>
    </form>
</section>

<section id="edit-contact-section" class="hidden">
  <h2>Edit Contact</h2>
  <form id="edit-contact-form">
    <input type="hidden" name="key">
    <input type="text" name="value" placeholder="New Value" required>
    <button type="submit">Save Changes</button>
  </form>
</section>

<script src="script.js"></script>
</body>
</html>
