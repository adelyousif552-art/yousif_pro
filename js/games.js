import {getGames} from './ui.js'
import {show} from './details.js'

export async function displayGames(cat){
    let inner2=document.getElementById('inner2')
    let allgames= await getGames(cat)
    let cartona=''

    for(let i=0;i<allgames.length;i++){
        cartona+=` 
        
        <div class="col-md-3    ">
                <div class="inner h-100  position-relative" id='games_inner cl '>
                    <div class='d-flex flex-column  h-100'>
                    <div class="position-relative">
                        <img src=${allgames[i].thumbnail} class="w-100" alt="game">
                        <div class="layer">

                        </div>
                    </div>
                   <div class="pt-2 px-1 h-100 position-relative">
                     <div class="d-flex justify-content-between align-items-center text-white ">
                        <h6>${allgames[i].title}</h6>
                        <button class="btn text-white">Free</button>
                    </div>
                    <div class='inner_p'>
                    <p class="text-center text-white-50  ">${allgames[i].short_description}</p>
                    </div>
                    <div class="d-flex justify-content-between align-items-center text-white position-absolute bottom-0 start-0 end-0  ">
                        <h6>${allgames[i].genre}</h6>
                        <h6>${allgames[i].platform}</h6>
                    </div>
                   </div>
                    
                    </div>
                </div>
            </div>`
         

    }
    
    
    inner2.innerHTML=cartona
}