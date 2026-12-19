import { initInfiniteScroll } from "./infinite-scroll.js";
import { initPagination} from "./pagination.js"
import { initLoadMore} from "./loadmore.js"
import { initBackToTop} from "./back-to-top.js"
//MODE DARK
const modeDark = document.querySelector("#toggle-dark");

modeDark.addEventListener('click', ()=>{
    document.body.classList.toggle('toggle-dark')
});

//INICIAR FUNCIONALIDADES
document.addEventListener("DOMContentLoaded", () => {
    initInfiniteScroll()
    initPagination()
    initLoadMore()
    initBackToTop()
})