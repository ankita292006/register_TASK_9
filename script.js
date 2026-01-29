const form = document.getElementById("registerForm");
const inputs = form.querySelectorAll("input");
const btn = form.querySelector("button");
const success = document.querySelector(".success");
const themeBtn = document.querySelector(".theme-toggle");

/* Restore */
inputs.forEach(i=>{
  i.value = localStorage.getItem(i.id) || "";
  i.oninput = ()=>localStorage.setItem(i.id,i.value);
});

/* Password rules */
password.oninput = ()=>{
  r1.classList.toggle("valid", password.value.length>=6);
  r2.classList.toggle("valid", /[A-Z]/.test(password.value));
  r3.classList.toggle("valid", /\d/.test(password.value));
  validate();
};

/* Email typo fix */
email.onblur = ()=>{
  email.value = email.value.replace("gmail.con","gmail.com");
};

/* Toggle password */
document.querySelector(".toggle").onclick=()=>{
  password.type = password.type==="password"?"text":"password";
};

/* Validation */
function validate(){
  btn.disabled = !(
    name.value &&
    email.value.includes("@") &&
    password.value.length>=6 &&
    confirm.value === password.value
  );
}
inputs.forEach(i=>i.oninput=validate);

/* Submit */
form.onsubmit = e=>{
  e.preventDefault();
  if(btn.disabled){
    form.classList.add("shake");
    setTimeout(()=>form.classList.remove("shake"),300);
    return;
  }
  success.textContent="🎉 Account Created!";
  localStorage.clear();
  confetti();
};

/* Theme */
themeBtn.onclick=()=>{
  document.body.classList.toggle("light");
};

/* Confetti */
function confetti(){
  const c=document.getElementById("confetti");
  const ctx=c.getContext("2d");
  c.width=innerWidth; c.height=innerHeight;
  for(let i=0;i<150;i++){
    ctx.fillStyle=`hsl(${Math.random()*360},100%,50%)`;
    ctx.fillRect(Math.random()*c.width,Math.random()*c.height,5,5);
  }
}
