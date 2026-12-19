export function initLoadMore(){
    const loadMoreButton = document.querySelector(".load-more");
    const container = document.querySelector("#loadMore");

    loadMoreButton.addEventListener('click', ()=>{
        loadMorePost();
    });

    function loadMorePost(){
        for(let i = 0; i < 3; i++){
            const post = document.createElement("div");
            post.classList.add('post');
            post.textContent = `Post ${container.children.length + 1}`;
            container.appendChild(post);
        }
        
    }
}