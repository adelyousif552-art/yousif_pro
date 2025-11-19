 import { getdetails } from "./ui.js"
 import { getGames } from "./ui.js"
 export  async function show(cat){
    
    let games_de=document.getElementById('det1')
   let allgames=await getGames(cat)
    let hm=document.getElementById('hm')
let inner5=document.querySelectorAll('.inner')
for(let i=0;i<inner5.length;i++){
     let getdet= await getdetails(allgames[i].id)
    
    inner5[i].addEventListener('click',function(){
        
        
        games_de.innerHTML=` <div class="container">
        <div class="row">
            <div class="col-md-6">
                <div class="details_inner text-white">
                    <h4 class="mb-4">Details Game</h4>
                    <img src=${getdet.thumbnail} class='w-100' alt="">

                </div>
            </div>
            <div class="col-md-6 position-relative">
            <button class='btn text-white  position-absolute end-0' id='close_btn'><i class="fa-solid fa-xmark"></i></button>
                <div class="details_inner text-white py-5">
                    <h4>Title: <span class="details_span  px-2 rounded-5"> ${getdet.title}</span></h4>
                    <h4>category: <span class="details_span  px-2 rounded-5"> ${getdet.genre}</span></h4>
                    <h4>platform <span class="details_span  px-2 rounded-5">${getdet.platform}</span></h4>
                    <h4>status <span class="details_span  px-2 rounded-5">${getdet.status}</span></h4>
                    <p>${getdet.description}</p>
                    <button class="btn btn_details "id='show_btn'>show game</button>
                    
                </div>
            </div>
        </div>
    </div>`
    games_de.classList.remove('d-none')
    hm.classList.add('d-none')
   
     
   let cl=document.getElementById('close_btn')
   let show_btn=document.getElementById('show_btn')
 cl.addEventListener('click',function(){
        games_de.classList.add('d-none')
    hm.classList.replace('d-none','d-block')
    
    })
    show_btn.addEventListener('click',function(){
        window.open(`${getdet.freetogame_profile_url}`,'_blank')
    })
    
    
    


    })
}
 



}





