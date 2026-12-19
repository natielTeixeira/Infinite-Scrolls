export function initBackToTop(){
    const container = document.querySelector('.box-back-to-top');
    const loadingIndicator = document.querySelector('.loading-indicator');
    const btnBackToTop = document.querySelector('#btnBackToTop');
    const isLoading = false;

    container.addEventListener('scroll', ()=>{
        //Mostra ou esconde o button
        btnBackToTop.style.display = container.scrollTop > 100 ? 'block': 'none';

        //Cheogu no fim da caixa?
        const reachedBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 5;
        
        if(reachedBottom && !isLoading){
            loadMorePost();
        }
    });

    btnBackToTop.addEventListener('click', ()=>{
        container.scrollTo({top: 0, behavior: "smooth"});
    })

    function loadMorePost(){
        isLoading = true;
        loadingIndicator.style.display = 'block';

        setTimeout(()=>{
            for(let i = 0; i < 3; i++){
                const post = document.createElement('div');
                post.className.add('post');
                post.textContent = `Post ${container.children.length + 1}`;
                container.appendChild(post);
            }
            loadingIndicator.style.display = 'none';
            isLoading = false;
        }, 1000);
    }
}