const OWNER = "YOUR_GITHUB_NAME";
const REPO  = "YOUR_REPO_NAME";
const ISSUE = 1;

const api =
  `https://api.github.com/repos/${OWNER}/${REPO}/issues/${ISSUE}/comments`;

function loadComments() {
  fetch(api)
    .then(res => res.json())
    .then(comments => {
      const chat = document.getElementById("chat");
      chat.innerHTML = "";

      comments.forEach(c => {
        if (c.user.login === "github-actions[bot]") return;

        const div = document.createElement("div");
        div.className = "message";
        div.innerHTML = `
          <div class="user">${c.user.login}</div>
          <div class="time">${new Date(c.created_at).toLocaleString()}</div>
          <div class="body">${c.body}</div>
        `;
        chat.appendChild(div);
      });
    });
}

loadComments();
setInterval(loadComments, 5000);
