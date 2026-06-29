const movies = [
    { 
        title: "Inception", 
        rating: "8.8", 
        img: "inception.jpg", 
        desc: "A thief steals secrets." 
    },
    { 
        title: "The Dark Knight", 
        rating: "9.0", 
        img: "knight.jpg", 
        desc: "Batman vs Joker." 
    },
    { 
        title: "Interstellar", 
        rating: "8.6", 
        img: "insterstellar.jpg", 
        desc: "Space mission." 
    },
    { 
        title: "The Matrix", 
        rating: "8.7", 
        img: "matrix.jpg", 
        desc: "Simulation reality." 
    },
    { 
        title: "Avatar", 
        rating: "7.9", 
        img: "avatar.jpg", 
        desc: "Life on Pandora." 
    },
    { 
        title: "Gladiator", 
        rating: "8.5", 
        img: "gladiator.jpg", 
        desc: "Roman general." 
    },
    { 
        title: "Parasite", 
        rating: "8.5", 
        img: "parasite.jpg", 
        desc: "Class struggle." 
    },
    { 
        title: "The Avengers", 
        rating: "8.0", 
        img: "avengers.jpg", 
        desc: "Heroes assemble." 
    }
];

const container = document.getElementById('movie-container');
container.innerHTML = movies.map(m => `
    <div class="movie-card">
        <img src="${m.img}" alt="${m.title}">
        <div class="info">
            <h3>${m.title}</h3>
            <p>⭐ Rating: ${m.rating}/10</p>
            <p>${m.desc}</p>
        </div>
    </div>
`).join('');