
import {displayGames} from './games.js'
import {show} from './details.js'
 let inner2=document.getElementById('inner2')
let home=document.getElementById('hm')
let gm=document.getElementById('games_de')
let items=document.querySelectorAll('.nav-link')
let close_btn=document.getElementById('close_btn')
for(let i=0;i<items.length;i++){
    items[i].addEventListener('click',function(e){
        inner2.innerHTML=`<div class="position-absolute top-0 end-0 bottom-0 start-0  d-flex justify-content-center align-items-center">
            <span class="loader "></span>
           </div>`

         displayGames(e.target.innerHTML);
         show(e.target.innerHTML)
         
         
    })
}


 await displayGames('shooter')
 await show('shooter')
 

 



