const apiKey = "1d665fac";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", async () => {

    const movie = document.getElementById("movie").value;

    if(movie===""){
        alert("Please enter a movie name");
        return;
    }

    const url=`https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`;

    try{

        const response=await fetch(url);
        const data=await response.json();

        if(data.Response==="False"){
            alert("Movie not found");
            return;
        }

        document.getElementById("poster").src=data.Poster;
        document.getElementById("title").innerText=data.Title;
        document.getElementById("year").innerText="📅 Year: "+data.Year;
        document.getElementById("rating").innerText="⭐ IMDb Rating: "+data.imdbRating;
        document.getElementById("genre").innerText="🎭 Genre: "+data.Genre;
        document.getElementById("plot").innerText="📝 Plot: "+data.Plot;

    }

    catch(error){
        alert("Something went wrong!");
        console.log(error);
    }

});