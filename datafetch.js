fetch("https://dummyjson.com/posts")
.then(response => response.json())
.then(data => {

    let posts = data.posts;

    let container = document.getElementById("posts");

    posts.forEach(post => {

        container.innerHTML += `
        <div class="card">
            <h2>${post.title}</h2>
            <p>${post.body}</p>
        </div>
        `;

    });

})
.catch(error => console.log(error));