let btns = document.getElementsByClassName("btn");
let titleElement = document.getElementsByClassName("postTitles")[0];


// ============================ using async && await =========================
async function getUsers(){
    try{
        let users = await fetch("https://jsonplaceholder.typicode.com/users");
        return await users.json();   
    }catch(error){
        console.log(error);
    }
}

getUsers().then((users) => {
    for(let i = 0; i < users.length; i++){
        btns[i].innerHTML = users[i]["name"];
    }
});


async function getPostTitles(index){
    try{
        let userPosts = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${index+1}`)
        let usesPostsJson = await userPosts.json();
        return usesPostsJson;
    }catch(error){
        console.log(error);
    }
}

for(let i = 0; i < btns.length; i++){
    btns[i].addEventListener("click", ()=> {
        titleElement.innerHTML = "";
        getPostTitles(i)
        .then((posts) => {
            for(let j = 0; j < posts.length; j++){
                titleElement.innerHTML += (j+1) + " " + posts[j]["title"]+"<br>";
            }
        }).catch(console.log);
    })
}

// ============================= using then && catch =============================

// fetch("https://jsonplaceholder.typicode.com/users")
// .then((response) => response.json())
// .then((responseJson) => {
//     for(let i = 0; i < responseJson.length; i++){
//         btns[i].innerHTML = responseJson[i]["name"];
//     }
// })
// .catch(console.log);



// for(let i = 0; i < btns.length; i++){
//     btns[i].addEventListener("click", ()=> {
//         titleElement.innerHTML = "";
//         fetch(`https://jsonplaceholder.typicode.com/posts?userId=${i+1}`)
//         .then((response) => response.json())
//         .then((responseJson) => {
//             for(let j = 0; j < responseJson.length; j++){
//                 titleElement.innerHTML += (j+1) + " " + responseJson[j]["title"]+"<br>";
//             }
//         }).catch(console.log);
//     })
// }