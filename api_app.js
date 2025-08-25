// Get HTML elements by their IDs
const form = document.getElementById('form');
const searchInput = document.getElementById('search');
const result = document.getElementById('result');

// API base URL for song lyrics
const apiURL = 'https://api.lyrics.ovh';

// Load Google API client with API key and YouTube API
gapi.load("client", loadClient);

// Function to load Google API client
function loadClient() {
    gapi.client.setApiKey("AIzaSyCXd8-DzhjLSwKvOTPJzFJkZHiKvsPNAJs");
    gapi.client.load("https://www.googleapis.com/discovery/v1/apis/youtube/v3/rest")
        .then(function() {
            console.log("GAPI client loaded for API");
            // Call the searchSong function after the client is loaded
            searchSong("initialQuery");
        })
        .catch(function(err) {
            console.error("Error loading GAPI client for API", err);
        });
}

// Event listener for form submission
form.addEventListener('submit', e => {
    e.preventDefault();
    const searchValue = searchInput.value.trim();

    if (!searchValue) {
        alert("There is nothing to search");
    } else {
        searchSong(searchValue);
    }
});

// Function to search for songs based on user input
// Function to search for songs based on user input
// Function to search for songs based on user input
async function searchSong(searchValue) {
    try {
        const searchResult = await fetch(`${apiURL}/suggest/${searchValue}`);

        if (!searchResult.ok) {
            if (searchResult.status === 404) {
                throw new Error('No song suggestions found. Please try a different search term.');
            } else {
                throw new Error(`Failed to fetch song suggestions (${searchResult.status} ${searchResult.statusText})`);
            }
        }

        const data = await searchResult.json();
        showData(data);
    } catch (error) {
        console.error(error.message);
        // Handle the error, e.g., display an error message to the user
    }
}



// Function to display search results in the result container
function showData(data) {
    result.innerHTML = `
        <ul class="song-list">
            ${data.data.map(song => `
                <li>
                    <div>
                        <strong>${song.artist.name}</strong> - ${song.title} 
                    </div>
                    <span data-artist="${song.artist.name}" data-songtitle="${song.title}">Get Lyrics</span>
                </li>`
            ).join('')}
        </ul>
    `;
}

// Event listener for "Get Lyrics" click
result.addEventListener('click', e => {
    const clickedElement = e.target;

    if (clickedElement.tagName === 'SPAN') {
        const artist = clickedElement.getAttribute('data-artist');
        const songTitle = clickedElement.getAttribute('data-songtitle');
        getLyrics(artist, songTitle);
    }
});

// Function to fetch and display lyrics
async function getLyrics(artist, songTitle) {
    const res = await fetch(`${apiURL}/v1/${artist}/${songTitle}`);
    const data = await res.json();
    const lyrics = data.lyrics.replace(/(\r\n|\r|\n)/g, '<br>');

    const lyricContainer = document.createElement('div');
    result.innerHTML = `
        <h4 style="margin-bottom:30px;"><strong>${artist}</strong> - ${songTitle}</h4>
        <p style="margin-top:20px;font-size:15px">${lyrics}</p>
    `;
    result.appendChild(lyricContainer);
}


const backgroundImages = document.getElementById('backgroundImages');
const images = backgroundImages.querySelectorAll('img');

let currentIndex = 0;

function changeBackground() {
    console.log('Changing background...');
    images[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % images.length;
    images[currentIndex].classList.add('active');
}

setInterval(changeBackground, 5000);
