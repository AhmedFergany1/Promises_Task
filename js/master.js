let postList = document.getElementsByClassName("postTitles")[0];

let btnContainer = document.getElementsByClassName("btn-container")[0];

let btns = document.getElementsByClassName("btn");

// ============================ using async && await =========================
async function getUsers() {
  try {
    let users = await fetch("https://jsonplaceholder.typicode.com/users");
    if(!users.ok) throw new Error("Failed to fetch Users");

    return await users.json();
    
  } catch (error) {
    console.log("Error on getting Users " + error.message);
  }
}

async function getPostTitles(userId) {
  try {
    let userPosts = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    );
    if(!userPosts.ok) throw new Error("Failed to fetch Posts");

    let userPostsJson = await userPosts.json();
    return userPostsJson;
  } catch (error) {
    console.log("Error on getting User Posts " + error.message);
  }
}

getUsers().then((users) => {
  if(!users) return;
  users.forEach(user => createBtn(user));
});

// ====================== Helper Function ================

function createBtn(user) {
  let btn = document.createElement("button");
  btn.innerHTML = user["name"];
  btn.classList.add("btn");
  btn.setAttribute("aria-label", `Show posts by ${user.name}`);
  btnContainer.appendChild(btn);

  addEventOnBtn(btn, user.id);
}

function addEventOnBtn(button, userId) {
  button.addEventListener("click", () => {

    const originalText = button.textContent;
    button.textContent = "Loading...";

    removeActive();

    button.classList.add("active");

    disableAllBtns(true);
    
    postList.textContent = "";

    getPostTitles(userId)
      .then((posts) => {
        if(!posts){
          postList.textContent = "No posts available.";
          return;
        }
        posts.forEach((post) => {
          const li = document.createElement("li");
          li.textContent = post["title"];
          postList.appendChild(li);
        })
      })
      .catch((error) => {
        console.log(error);
        postList.innerHTML = "<li class='error'>Failed to load posts.</li>";
      })
      .finally(() => {
        disableAllBtns(false);
        button.textContent = originalText;
      });
  });
}



function removeActive(){
  for(let b of btns){
    b.classList.remove("active");
  }
}



function disableAllBtns(state){
  for(let btn of btns){
    btn.disabled = state;
  }
}

