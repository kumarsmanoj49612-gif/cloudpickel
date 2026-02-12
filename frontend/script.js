const signupBtnlink = document.querySelector('.signupBtn-link');
const loginBtnlink = document.querySelector('.loginBtn-link');
const wrapper = document.querySelector('.wrapper');

signupBtnlink.addEventListener('click', () => {
    wrapper.classList.toggle('active');
});

signInBtnlink.addEventListener('click', () => {
    wrapper.classList.toggle('active');
});

