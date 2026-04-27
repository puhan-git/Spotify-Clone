console.log("Welcome to Spotify");
letsongIndex=0;
let audioElement=new Audio('songs/1.mp3');
let masterplay = document.getElementById('masterplay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let songs=[
    {songName:"",filePath:"songs/1.mp3",coverPath:""},
    {songName:"",filePath:"",coverPath:""},
    {songName:"",filePath:"",coverPath:""},
    {songName:"",filePath:"",coverPath:""},
    {songName:"",filePath:"",coverPath:""},
    {songName:"",filePath:"",coverPath:""},


]

 songItems.forEach((element, i)=>{ 
    element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
})

//Handle play/pause click
masterplay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-circle-pause'); 
        gif.style.opacity=1;
    }
    else{
        audioElement.pause();
        masterplay.classList.remove('fa-circle-pause');
        masterplay.classList.add('fa-circle-play');
        gif.style.opacity=0; 
    }
})

//Listen to Events
audioElement.addEventListener('timeupdate',()=>{
    console.log('timeupdate');

    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    console.log(progress);
    myProgressBar.value=progress;
})

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime = myProgressBar.value*audioElement.duration/100;
})
const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    })
}

Array.from(document.getElementsByClassName("songItemplay")).forEach(element => {
    element.addEventListener('click',(e)=>{
        console.log(e.target);
        makeAllPlays();
        index= parseInt(e.target.id);
        e.target.classList.remove('fa-circle-play');
         e.target.classList.add('fa-circle-pause');
        audioElement.src = `songs/${index+1}.mp3`;
        audioElement.currentTime=0;
        audioElement.play();
        masterplay.classList.remove('fa-circle-play');
         masterplay.classList.add('fa-circle-pause');
    })
});
