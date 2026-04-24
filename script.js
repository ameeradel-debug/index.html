let posts = JSON.parse(localStorage.getItem("posts")) || [];
let currentCategory = "الكل";

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
    displayPosts();
}

function addPost() {
    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;
    let category = document.getElementById("category").value;
    let imageInput = document.getElementById("image");

    if (!title || !content) {
        alert("املأ الحقول");
        return;
    }

    let reader = new FileReader();
    reader.onload = function () {
        let newPost = {
            title,
            content,
            category,
            image: reader.result || "",
            views: 0
        };

        posts.push(newPost);
        localStorage.setItem("posts", JSON.stringify(posts));

        alert("تم النشر!");

        document.getElementById("title").value = "";
        document.getElementById("content").value = "";
    };

    if (imageInput.files[0]) {
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        reader.onload();
    }
}

function displayPosts() {
    let container = document.getElementById("posts");
    container.innerHTML = "";

    posts.forEach((post, index) => {
        if (currentCategory !== "الكل" && post.category !== currentCategory) return;

        let div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <h3>${post.title}</h3>
            <p>📂 ${post.category}</p>
            ${post.image ? `<img src="${post.image}">` : ""}
            <p>${post.content}</p>
            <p>👁️ المشاهدات: ${post.views}</p>
            <button onclick="increaseViews(${index})">👁️ عرض</button>
        `;

        container.appendChild(div);
    });
}

function increaseViews(index) {
    posts[index].views++;
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
}

function filterCategory(cat) {
    currentCategory = cat;
    showPage('postsPage');
}

displayPosts();