
let arrowUp = document.getElementById('arrow');
window.addEventListener('scroll', function () {
  if (window.scrollY >= 400) {
    arrowUp.style.display = 'block';
  } else {
    arrowUp.style.display = 'none';
  }
})
arrowUp.addEventListener('click', function () {
  window.scrollTo({
    left: 0,
    top: 0,
    behavior: "smooth",
  });
})
window.showMore = function () {
  let age = Number(prompt('what is your age?'))
  alert("what is your age?")
  if (age <= 20) {
    alert('sorry your age is not suitable')

  } else {
    alert('welcome in mamba');
  }
}

const text=document.getElementById('h1').style.color='hsl(206, 64%, 20%)';


function filterItem(category){
  console.log(category)

  const items= document.querySelectorAll('.portfolio-item')
  console.log(items);

  items.forEach(item=>{
    if(category==='all'){
      item.style.display='block'
      

    }
    else if(item.classList.contains(category)){
      item.style.display='block'
    }
    else{
      item.style.display='none'
    }
  })
}
// IMAGE POPUP

function previewImage(imageSrc){

    document.getElementById("popup").style.display = "flex";

    document.getElementById("popup-img").src = imageSrc;

}



// CLOSE IMAGE POPUP

function closePopup(){

    document.getElementById("popup").style.display = "none";
    

}



// OPEN DETAILS MODAL

function openDetails(title , description , price , image){

    document.getElementById("detailsModal").style.display = "flex";

    document.getElementById("details-title").innerHTML = title;

    document.getElementById("details-description").innerHTML = description;

    document.getElementById("details-price").innerHTML = price;

    document.getElementById("details-img").src = image;

}



// CLOSE DETAILS MODAL

function closeDetails(){

    document.getElementById("detailsModal").style.display = "none";

}
window.addEventListener('scroll', reveal);

function reveal() {

  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach(function(item) {

    const windowHeight = window.innerHeight;
    const revealTop = item.getBoundingClientRect().top;
    const revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {

      item.classList.add('active');

    } else {

      item.classList.remove('active');

    }

  });

}