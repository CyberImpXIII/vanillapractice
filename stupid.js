window.onload = ()=>{
    document.getElementById('api-send').onclick = ()=>{
        console.log(document.getElementById('search-input').value);
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res=> res.json())
        .then(data=>{
            console.log(data);
            let output = '';
            Object.values(data).forEach(element => {
                output += `<p> ${element.title} </p> `
            });
            document.getElementById('image-dump').innerHTML = output;
        })
    }
}
