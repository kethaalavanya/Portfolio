// Skill bar animation
window.addEventListener('scroll', () => {
    const skills = document.querySelectorAll('.skill-bar span');
    const trigger = window.innerHeight / 1.2;
    skills.forEach(skill => {
        const top = skill.getBoundingClientRect().top;
        if(top < trigger){
            skill.style.width = skill.getAttribute('style'); // triggers width from inline style
        }
    });
});
