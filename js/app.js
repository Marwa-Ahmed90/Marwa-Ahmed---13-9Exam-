const accordions = document.getElementsByClassName('accordion');

for(i = 0; i < accordions.length; i++){
  accordions[i].addEventListener('click', function(){
    this.classList.toggle('active');

    let desc = this.nextElementSibling;
    if(desc.style.display == "block"){
      desc.style.display = "none"
    }else {
      desc.style.display = "block"
    }
  });
}

