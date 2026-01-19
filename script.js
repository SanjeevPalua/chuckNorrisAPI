const loadJokesButton = document.getElementById('loadButton');
const jokesContainer = document.getElementById('jokeText');

const jokes = async () => {
    try {
        const response = await fetch('https://api.chucknorris.io/jokes/random');
        const data = await response.json(); 
        jokesContainer.innerText = data.value;
        console.log(data.value);
    }catch(error){
        // alert("Something Went wrong")
        console.error("Error fetching joke:", error);
    }
};

loadJokesButton.onclick = jokes;