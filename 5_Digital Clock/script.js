const div = document.querySelector('div');
setInterval(()=>{
    let time = new Date();
    // console.log(time.toLocaleTimeString()); //* for printing only time
    div.textContent = time.toLocaleTimeString();
},1000)


