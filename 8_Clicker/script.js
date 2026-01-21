const body = document.querySelector('body');
body.addEventListener('click',(e)=>{
    console.log(e.clientX , e.clientY); //* get coordinates of mouse click

    const circle = document.createElement('div');
    circle.classList.add('circle');
    circle.textContent = "hi"

    const color = ['red' , 'blue' , 'green' , 'yellow' , 'purple' , 'pink' , 'orange'];
    circle.style.backgroundColor = color[Math.floor(Math.random() * color.length)];

    circle.style.top = `${e.clientY-25}px`; //* -25 bsc circlr start from exactly where mouse clicked
    circle.style.left = `${e.clientX-25}px`;

    body.appendChild(circle);


    //* after appending all created ele are there (bsc opacity is 0 that's why not visible) . we need to remove them

    setTimeout(()=>{ //* run only one time (setInterval runs continues)
        circle.remove();
    },5000);
})