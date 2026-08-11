let inp = document.querySelector("#input")
let trans = document.querySelector("#translateBtn")
let out = document.querySelector("#output")
let email = "email@gmail.com"

async function translateText(){
    let text = input.value.trim()
    if(text==""){
        alert("введіть текст")
        return
    }   
    let safeText = encodeURIComponent(text)
     const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;
     const response = await fetch(url   )
     const data = await response.json();
     console.log(data)
     out.textContent = data.responseData.translatedText
}

trans.addEventListener("click", translateText);








