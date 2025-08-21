function clicked() {
    const img = document.getElementById("dog");
    const data= fetch("https://random.dog/woof.json")
    .then((data)=>{
      orginaldata=data.json()
      return orginaldata
    })
    .then((orginaldata)=>{
      img.setAttribute("src",orginaldata.url)
    })
   }
  
  
  
 