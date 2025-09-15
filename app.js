// UI
const slides = document.getElementsByClassName('carousel-item');        // 0 1 2
const dots = document.querySelectorAll('.dot');         // 0 1 2
// console.log(slides);        // HTMLCollection { 0: div.carousel-item, 1: div.carousel-item, 2: div.carousel-item, length: 3 }
// console.log(dots);          // NodeList(3) [ li.dot, li.dot, li.dot ]

let currslide = 1;          // 1 2 3

document.getElementById('prev').addEventListener('click',function(){
    // console.log('i am prev.');      // i am prev.

    // console.log(currslide -= 1);    // 
    // console.log(currslide--);       // 

    carousel(currslide -= 1);
    
});

document.getElementById('next').addEventListener('click',function(){
    // console.log('i am next.');      // i am next.

    // console.log(currslide += 1);        // 
    // console.log(currslide++);               // 

    carousel(currslide += 1);
});

carousel(currslide);

function carousel(slidenum){

    // console.log(slidenum);
    
    let x,y;

    // hide all slides
    for(x = 0; x < slides.length; x++){
        slides[x].style.display = "none";
    }

    // hide all dots
    for(y=0; y < slides.length; y++){

        // Method 1
        // dots[y].className = "dot";

        // Method 2
                            // to get old dot
                                          // replace(old value,replace value)
        // dots[y].className = dots[y].className.replace("active","");

        // Method 3
        dots[y].classList.remove("active");

    }
        // 1    >       3
    if(slidenum > slides.length){
        currslide = 1;
    }else if(slidenum < 1){
        currslide = slides.length;
    }

    // currslide 1 2 3 or 3 2 1
    // console.log(currslide);

    slides[currslide - 1].style.display = "block";

    // Method 1
    // dots[currslide - 1].className = "dot active";
    // Method 2
    // dots[currslide - 1].className += " active";
    // Method 3
    dots[currslide - 1].classList.add('active');

}

for(let q = 0; q < dots.length; q++){
    dots[q].addEventListener('click',function(){

        currslide = this.getAttribute('data-bs-slide-top');
        // console.log(currslide);     // 1    2   3

        carousel(currslide);
    });
}

// dots                0           1           2
// slides              0           1           2
// currslide           1-1 = 0     2-1=1       3-1=2










