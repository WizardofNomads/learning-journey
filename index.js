const viewMoreBtn = document.getElementById('view-more-btn')

viewMoreBtn.addEventListener('click', function(){
    document.querySelector('.old-posts').classList.remove('hidden')
})