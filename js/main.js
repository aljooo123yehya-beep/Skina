let cards=document.querySelector(".cards")
let audio=document.querySelector("#audio")
let timeOfAya=document.querySelector(".time-Aya")
let range=document.querySelector("#range")
let play=document.querySelector("#play")
let prev=document.querySelector("#prev")
let next=document.querySelector("#next")
let timeGoing =document.querySelector(".timeGoing")
let textSurah=document.querySelector(".name-surah")
let search=document.querySelector("#search")
async function QuranList(){
    let QuranDate=await fetch("https://api.alquran.cloud/v1/surah")
    let DatoQuranFromFetch= await QuranDate.json()
    showDateQurain(DatoQuranFromFetch)
}
function showDateQurain(date){
    for(let i =0;i<date.data.length;i++){
        //card
        numberOfSurah=date.data[i]["number"]
        let card =document.createElement("div")
        card.className=`card`
        card.classList.add(`card${numberOfSurah}`)
        card.dataset.name=date.data[i]["englishName"].toLowerCase()
        cards.appendChild(card)
        //AyahPlay
        let AyahPlay=document.createElement("div")
        AyahPlay.className="AyahPlay"
        card.appendChild(AyahPlay)
        //cycle
        let cycle=document.createElement('div')
        cycle.className='cycle'
        cycle.innerHTML=`<span>${date.data[i]["number"]}</span>`
        AyahPlay.appendChild(cycle)
        //name-NumbersAyhs
        let nameNumbersAyhs=document.createElement("name-NumbersAyhs")
        nameNumbersAyhs.className="name-NumbersAyhs"
        AyahPlay.appendChild(nameNumbersAyhs)
        //name
        let name=document.createElement("name")
        name.className="name"
        name.innerHTML=date.data[i]["englishName"]
        nameNumbersAyhs.appendChild(name)
        //nuberAyhs
        let nuberAyhs=document.createElement("div")
        nuberAyhs.className="nuberAyhs"
        nuberAyhs.innerHTML=`${date.data[i]["numberOfAyahs"]} Ayahs`
        nameNumbersAyhs.appendChild(nuberAyhs)
        // button
        let button=document.createElement("div")
        button.className="button"
        card.appendChild(button)
        // button
        let buttonInButton=document.createElement("button")
        buttonInButton.innerHTML=`<i class="fa-solid fa-pause"></i>`
        button.appendChild(buttonInButton)
    }
    let card=document.querySelectorAll(".card")
    card.forEach((el)=>{
        el.addEventListener("click",()=>{
            card.forEach((elment)=>{
                elment.classList.remove("active")
                elment.style.border="2px solid var(--border)"
            })

            el.classList.toggle("active")
            el.style.border="2px solid var(--green)"
            let number=document.querySelector(".active .cycle span")
            audio.src=`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${number.innerHTML}.mp3`
            audio.play()
            audio.onloadedmetadata = () => {
                let isDragging=false
                let minutes=Math.floor(audio.duration/60);
                let seconds= Math.floor(audio.duration % 60);
                if(seconds<10){
                    seconds="0"+seconds
                }
                timeOfAya.innerHTML=`${minutes}:${seconds}`
                range.max=audio.duration
                range.onmousedown=()=>{
                    isDragging=true
                }
                range.onmouseup=()=>{
                    isDragging=false;
                    audio.currentTime=range.value
                }
                audio.ontimeupdate=()=>{
                    if(!isDragging){
                        range.value=audio.currentTime
                    }
                    let minutes=Math.floor(audio.currentTime/60);
                    let seconds= Math.floor(audio.currentTime % 60);
                    if(seconds<10){
                        seconds="0"+seconds
                    }
                        timeGoing.textContent=`${minutes}:${seconds}`
                    }
                play.innerHTML=`<i class="fa-solid fa-pause"></i>`
            };
            textSurah.textContent=el.dataset.name
        })
    })
        play.addEventListener("click",()=>{
        if(play.innerHTML===`<i class="fa-solid fa-pause"></i>`){
            play.innerHTML=`<i class="fa-solid fa-play"></i>`
            audio.pause()
        }else{
            play.innerHTML=`<i class="fa-solid fa-pause"></i>`
            audio.play()
        }
    })
    prev.addEventListener("click",()=>{
        let number=document.querySelector(".active .cycle span")
        let Number=+number.innerHTML-1
        let NumberInAudio=Number.toString()
        audio.src=`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${NumberInAudio}.mp3`
        audio.play()
        let activeElement=document.querySelector(".active");
        let activeElementnew=document.querySelector(`.card${Number}`)
        activeElementnew.classList.add("active")
        activeElementnew.style.border="2px solid var(--green)"
        activeElement.classList.remove("active")
        activeElement.style.border="2px solid var(--border)"
        textSurah.textContent=activeElementnew.dataset.name
    })
    next.addEventListener("click",()=>{
        let number=document.querySelector(".active .cycle span")
        let Number=+number.innerHTML+1
        let NumberInAudio=Number.toString()
        audio.src=`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${NumberInAudio}.mp3`
        audio.play()
        let activeElement=document.querySelector(".active");
        let activeElementnew=document.querySelector(`.card${Number}`)
        activeElementnew.classList.add("active")
        activeElementnew.style.border="2px solid var(--green)"
        activeElement.classList.remove("active")
        activeElement.style.border="2px solid var(--border)"
        textSurah.textContent=activeElementnew.dataset.name
    })
    let cardInBody=document.querySelectorAll(".card")
    search.addEventListener("input",()=>{
        cardInBody.forEach((el)=>{
            if(el.dataset.name.includes(search.value.trim().toLowerCase())){
                el.style.display=""
            }else if(search.value===""){
                el.style.display=""
            }else{
                el.style.display="none"
            }
        })
    })
}
QuranList()
