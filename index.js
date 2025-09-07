const username = document.querySelector(".username");
const password = document.querySelector(".password");
const btn = document.querySelector(".loginBtn");
const url =
  "https://script.google.com/macros/s/AKfycbxAiu_gzsKZLPW4lOJkdBx33yqMWRVkPe4cmtzTdd20dC4Dl8R3FdtBHzuKTHoJGZBy/exec";

let users = [];



// Fetch user data first
getData();

function getData() {
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      users = data.data; // store users for later checking


      
    })
    .catch((err) => console.error("Error fetching data:", err));
}

// Attach click handler once
btn.addEventListener("click", () => {
  
  
    const userFound = users.find( check =>(
        check.user == username.value && check.password == password.value
    ))

    if(userFound){
        if(userFound.role == "admin"){
        location.href='index2.html'
        
        } else if (userFound.role == 'user') {
            location.href = 'index3.html'
        }
    } else(
        alert('Please Correct Username & passward')
    )
    
  
});
