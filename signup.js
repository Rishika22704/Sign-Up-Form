let SignUpBtn=document.querySelector(".signup_btn");
let SignInBtn=document.querySelector(".signin_btn");
let NameField=document.querySelector(".name_field");
let Underline=document.querySelector(".underline");
let title=document.querySelector(".title");
let text=document.querySelector(".text");

SignInBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    NameField.parentElement.style.maxHeight = '0';
    NameField.parentElement.style.padding = '0';
    // NameField.parentElement.style.margin = '0';
    title.textContent="Sign In";
    // SignInBtn.style.backgroundColor = 'green';
    // SignInBtn.style.color = '#fff';
    // SignUpBtn.style.backgroundColor = '#e4e2e2';
    // SignUpBtn.style.color = '#000';
    SignInBtn.classList.add('signup_btn');
    SignUpBtn.classList.remove('signup_btn');
    Underline.style.transform = 'translateX(30px)';
    text.textContent="Forgot Password?";
});

SignUpBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    NameField.parentElement.style.maxHeight = '60px';
    NameField.parentElement.style.padding = '12px 15px';
    title.textContent="Sign Up";
    SignInBtn.classList.remove('signup_btn');
    SignUpBtn.classList.add('signup_btn');
    Underline.style.transform = 'translateX(0px)';
    text.textContent="Password Suggestions";
});