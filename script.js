const body = document.querySelector('body')

let circle = document.querySelector('#minicircle')

body.addEventListener('mousemove', function(dets){
  circle.style.left =  dets.x+'px';
  circle.style.top =  dets.y+'px';
})

var elem = document.querySelectorAll('.elem')

elem.forEach(function(val) {
  console.log(val)
  val.addEventListener('mouseenter' ,function (){
    val.childNodes[0].style.opacity = 1
  })
})
