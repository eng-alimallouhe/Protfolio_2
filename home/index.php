<?php
session_start();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    <title>Home</title>
</head>
<body>
    <nav>
        <h1>Engineer Ali</h1>
        <div class="nav-links">
            <div>
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About Me</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>
            <div>
                <?php if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true): ?>
                <button 
                onclick="window.location.href='../includes/log-out.php'"
                type="submit">Log out</button>
                <?php else: ?>
                <a href="../login/index.html">Log In</a>
                <?php endif; ?>
            </div>
        </div>
    </nav>

    <div  id="home" class="nav-gaord"></div>

    <section>
        <div class="hero">
            <div>
                <h1>Hi, I am, 
                    <span>Ali Mallouhe</span> 
                </h1>
                <p>Full Stack Developer</p>
            </div>
            <div class="personal-image">
                <img src="../../assets/images/ali.png" alt="Ali Mallouhe">
            </div>
        </div>        

        <div id="about" class="about">
            <h2>About Me</h2>
            <p>
                I am a passionate software engineer with expertise in ASP.NET and Angular. I love creating dynamic and responsive web applications that provide great user experiences. With a strong foundation in both front-end and back-end technologies, I enjoy tackling challenges and continuously learning new skills to enhance my craft.
                My journey in software development has been driven by a desire to innovate and improve the way people interact with technology. I believe in the power of collaboration and strive to contribute positively to every project I am a part of. Whether it's building robust APIs or crafting intuitive user interfaces, I am dedicated to delivering high-quality solutions that meet the needs of users and businesses alike.
            </p>
        </div>


        <div id="services" class="what-i-do">
            <h2>What I Do</h2>
            <p>I am a software engineer with a passion for building web applications and solving complex problems.</p>
            <div class="what-i-do-boxs">
            <div class="what-i-do-box">
                <span class="material-icons">api</span>
                <p>Software Development</p>
            </div>

            <div class="what-i-do-box">
                <span class="material-icons">terminal</span>
                <p>Web Development</p>
            </div>

            <div class="what-i-do-box">
                <span class="material-icons">design_services</span>
                <p>Web Design</p>
            </div>
            </div>
        </div>
        
        <div class="skills-container">
            <h3>My Skills</h3>
            <div id="skills" class="skills">

            </div>
        </div>

        <div class="projects-container">
                <h3>My Projects</h3>
                <div class="projects" id="projects">

                </div>
        </div>

        <div id="contact" class="contact">
            <h2>Get in touch</h2>
            <div class="social-media">

            </div>

            <p>If you have any questions or want to collaborate, feel free to reach out!</p>
            
            <form action="/contact" method="post">
                <input type="text" name="name" placeholder="Your Name" required>
                <input type="email" name="email" placeholder="Your Email" required>
                <textarea name="message" placeholder="Your Message" required></textarea>
                <div class="submit-container">
                    <input type="submit" value="Send Message">  
                </div>
            </form>
        </div>
    </section>

    <footer>
        <p>&copy; 2023 Engineer Ali. All rights reserved.</p>
    </footer>
    <script src="./script.js"></script>
</body>
</html>