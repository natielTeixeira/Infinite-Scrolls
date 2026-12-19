export function initInfiniteScroll(){
    let isLoading = false;
    
    const container = document.querySelector('#infiniteScroll');

    if(!container) return;

    //Carregar Post
    function loadPost(){
        if(isLoading) return;
        isLoading = true;

        for(let i = 0; i < 100; i++){
            const post = document.createElement("div");
            post.classList.add("post")
            post.textContent = `Post ${container.querySelectorAll('.post').length + 1}`;
            container.appendChild(post);
        }
        isLoading = false;
       
    }
     //Carregamento inicial
        loadPost();

        //Evento de Infinite Scroll

        window.addEventListener('scroll', () => {
            const scrollPosition = window.innerHeight + window.scrollY;
            const pageHeight = document.documentElement.scrollHeight;

            if(scrollPosition >= pageHeight - 100){
                loadPost()
            }
        })
}