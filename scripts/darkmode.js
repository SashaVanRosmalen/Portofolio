// Darkmode function and variables
let darkmode = localStorage.getItem('dark-mode');
const themeSwitch = document.getElementById('theme-switcher');

const enableDarkMode = () => {
    document.body.classList.add('dark-mode');
    localStorage.setItem('dark-mode','active');
}

const disableDarkMode = () => {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('dark-mode',null);
}

const toggleDarkMode = () => {
    darkmode = localStorage.getItem('dark-mode');
    darkmode !== "active" ? enableDarkMode() : disableDarkMode();
}

if(darkmode == 'active') enableDarkMode();

themeSwitch.addEventListener('click',toggleDarkMode);
// End of Darkmode

