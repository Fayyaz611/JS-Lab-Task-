function showGreeting() {
    var now = new Date();
    var hour = now.getHours();
    var greetingText = "";
  
    if (hour < 12) {
      greetingText = "Good Morning!";
    } else if (hour < 18) {
      greetingText = "Good Afternoon!";
    } else {
      greetingText = "Good Evening!";
    }
  
    document.getElementById("greeting").innerHTML = greetingText;
  }
  
  showGreeting();
  

  function toggleTheme() {
    var body = document.body;
    var btn = document.getElementById("themeBtn");
  
    body.classList.toggle("dark-mode");
  
    if (body.classList.contains("dark-mode")) {
      btn.innerHTML = "Light Mode";
    } else {
      btn.innerHTML = "Dark Mode";
    }
  }
  
  
  function showSection(sectionId) {
    var sections = ["about", "projects", "contact"];
  
    for (var i = 0; i < sections.length; i++) {
      var section = document.getElementById(sections[i]);
  
      if (sections[i] === sectionId) {
        section.style.display = "block";
      } else {
        section.style.display = "none";
      }
    }
  }
  

  var form = document.getElementById("contactForm");
  
  form.addEventListener("submit", function (event) {
    event.preventDefault();
  
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
  
    var nameError = document.getElementById("nameError");
    var emailError = document.getElementById("emailError");
    var messageError = document.getElementById("messageError");
    var result = document.getElementById("formResult");
  
    var isValid = true;
  
    if (name.trim() === "") {
      nameError.innerHTML = "Name cannot be empty.";
      isValid = false;
    } else {
      nameError.innerHTML = "";
    }
  
    
    if (!emailPattern.test(email)) {
      emailError.innerHTML = "Please enter a valid email.";
      isValid = false;
    } else {
      emailError.innerHTML = "";
    }
  

    if (message.trim().length < 10) {
      messageError.innerHTML = "Message must be at least 10 characters.";
      isValid = false;
    } else {
      messageError.innerHTML = "";
    }
  

    if (isValid) {
      result.innerHTML = "Thank you, " + name + "! Your message was sent.";
      form.reset();
    } else {
      result.innerHTML = "";
    }
  });