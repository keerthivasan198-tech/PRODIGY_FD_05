let userName = "";

function createProfile() {
    userName = document.getElementById("username").value;
    document.getElementById("profileName").innerText =
        "Welcome, " + userName + "!";
}

function addPost() {
    let postText = document.getElementById("postText").value;
    if (postText === "") return;

    let postDiv = document.createElement("div");
    postDiv.className = "post";

    postDiv.innerHTML = `
        <strong>${userName}</strong>
        <p>${postText}</p>
        <span class="like" onclick="likePost(this)">❤️ Like</span>
        <p>Comments:</p>
        <input type="text" placeholder="Add a comment"
               onkeydown="addComment(event, this)">
        <div class="comments"></div>
    `;

    document.getElementById("posts").prepend(postDiv);
    document.getElementById("postText").value = "";
}

function likePost(element) {
    element.innerText = "❤️ Liked";
}

function addComment(event, input) {
    if (event.key === "Enter") {
        let comment = document.createElement("p");
        comment.innerText = input.value;
        input.nextElementSibling.appendChild(comment);
        input.value = "";
    }
}
