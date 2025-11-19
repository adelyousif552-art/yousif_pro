



	export async function getGames(cat){
         const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '018fccd32fmsh362f9c854410bc1p1ba53fjsn94eb1e1284ef',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};
        const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${cat}`, options);
	const result = await response.json()
    return result
	
    }

    export async function getdetails(id1){
        
        
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '018fccd32fmsh362f9c854410bc1p1ba53fjsn94eb1e1284ef',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};


	const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id1}`, options);
	const result = await response.json();
	return result

	

    }
    
