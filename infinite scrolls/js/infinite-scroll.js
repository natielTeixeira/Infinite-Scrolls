export function initInfiniteScroll(){
    const container = document.querySelector('#infiniteScroll');
    if(!container) return;

    let isLoading = false;
    const postsPerLoad = 10;

    function loadPost(){
        if(isLoading) return;
        isLoading = true;

        //Simula uma requisição demorada
        setTimeout(() => {
            for(let i = 0; i<postsPerLoad; i++){
                const post = document.createElement('div');
                post.classList.add('post')
                post.textContent = `Post ${container.children.length + 1}`;
                container.appendChild(post);
            }
            isLoading = false;
        }, 500);
    }
    //Carregamento inicial
    loadPost();

    //Evento de infinite scroll
    container.addEventListener('scroll', ()=>{
        const reachedBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 100;

        if(reachedBottom){
            loadPost();
        }
    });
}