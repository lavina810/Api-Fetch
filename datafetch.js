let api = "https://dummyjson.com/posts";
let parent = document.querySelector(".parent")
async function DataFetch() {
    try{
        let res = await fetch(api)
        let data =  await res.json();
        console.log(data)
        data.posts.forEach((item,index)=>{
            let child = document.createElement("div")
            child.classList.add("card");
            child.innerHTML= `<h2>${item.title}</h2>
            <p>${item.body}</p>
            <h3>${item.views}</h3>`
            parent.appendChild(child);
        });
    }catch(error){
        console.log(error)
    }
}
DataFetch();