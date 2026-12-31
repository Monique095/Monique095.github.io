const typewriterElement = document.querySelector(".typewriter");
const roles = ["Full Stack Developer", "Figma Designer", "Team Lead", "Web Expert", "SEO Expert"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
    const currentRole = roles[roleIndex];
    
    if (!deleting) {
        // Adding characters
        typewriterElement.textContent = currentRole.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(type, 1500); // Wait at the end
            return;
        }
    } else {
        // Removing characters
        typewriterElement.textContent = currentRole.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
    
    // Typing is slower (150ms), deleting is faster (75ms)
    const speed = deleting ? 75 : 150;
    setTimeout(type, speed);
}

// Start the function
type();