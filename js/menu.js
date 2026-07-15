
const $menu_vert = document.querySelector('.menu-v img');
const $ul = document.querySelector('.nav-menu ul');
const $li = $ul.querySelectorAll('li');



$menu_vert.addEventListener('click', function () {
    //abrir menu
    if ($menu_vert.getAttribute('src') == "img/icon/menu.png") {
        $ul.setAttribute('style', 'left: 0'); 
        $menu_vert.setAttribute('src', "img/icon/delete.png");
    }else{
        if (window.screen.width > 475) {
            $ul.setAttribute('style', 'left: 100rem');
            $menu_vert.setAttribute('src', "img/icon/menu.png");
        }else{
            $ul.setAttribute('style', 'left: 30rem');
            $menu_vert.setAttribute('src', "img/icon/menu.png");
        }
        
    } 
});

for (let i = 0; i < $li.length; i++) {
    $li[i].addEventListener('click', ()=>{
        
        if (window.screen.width > 475) {
            $ul.setAttribute('style', 'left: 100rem');
            $menu_vert.setAttribute('src', "img/icon/menu.png");
        }else{
            $ul.setAttribute('style', 'left: 30rem');
            $menu_vert.setAttribute('src', "img/icon/menu.png");
        }
        
    });
    
}



