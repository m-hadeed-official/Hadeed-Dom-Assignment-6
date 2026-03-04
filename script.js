let form = document.getElementById("form");
let t5Para = document.getElementById("t5Para");

function clearErrors() {
  t5Para.innerText = "Errors show Here";
}

form.addEventListener("submit", (e) => {
  // task 1
  e.preventDefault();
  //   alert("form submitted successfully");

  let name = e.target.name.value;
  let email = e.target.email.value;
  let password = e.target.password.value;

  console.log(password.length);
  if (name && email.includes("@") && password.length > 6) {
    t5Para.innerText = "form submitted successfully";
  } else {
    //   task 2
    //   name ? alert("task 2 : Success") : alert("task 2 : Name is required");

    //   task 5
    name ? null : (t5Para.innerText = " task 2 : Name is required");

    //   task 3
    //   email.includes("@") ? alert("task 3 :success"): alert("task 3 : Invalid Email"); //Removed because of task 5

    //   task 5
    email.includes("@") ? null : (t5Para.innerText = " task 3 : Invalid Email");

    // task 4
    //   password.length < 6
    //     ? alert("task 4 :  Password must be at least 6 characters")
    //     : null;

    //   task 5
    password.length < 6
      ? (t5Para.innerText = " task 4 :  Password must be at least 6 characters")
      : null;
  }
});
