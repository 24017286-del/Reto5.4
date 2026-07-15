const API_KEY = 'ym96VGeteYXILCoTn6Wf9jcaVnVPgZe3MJyvXvPX';
const url = `https://api.thenewsapi.com/v1/news/top?api_token=${API_KEY}&locale=us&limit=3`;



async function a() {
    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error(`Error en el servidor: ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        if (!datos || datos.length === 0) {
            console.warn("No hay noticias");
            mensaje("Por el momento no hay publicaciones nuevas.");
            return;
        }
        renderizarNoticias(datos);
    } catch (error) {
        mensaje.error("Fallo en la conexión con la API:", error);
        mensaje("No se contacto con el servidor");
    }
}

    
    
fetch(url).then(resp => resp.json()). catch(error => console.error('Error', error)) .then(dato => {
    console.log(dato);
    

    let noticias = (dato.data);
        noticias.map(function(a){
            let mostrar_noticia = document.getElementById('noticias');
            let div = document.createElement('noticias');
            
            div.innerHTML = `<br><img style="max-width:800px" src=${a.image_url}><br><p>${a.title}</p><p>${a.description}</p><p>${a.url}</p>`;

           mostrar_noticia.appendChild(div);


    
    

            document.getElementById('refrescar').addEventListener('click', function(a) {
            fetch(url).then(response => response.json()).then(dato => {

            let noticias = (dato.data);
            noticias.map(function(a){
            let url='https://newsapi.org/v2/top-headlines?country=us&apiKey=29ca54857a084a718b18daca655c7f61';
            let mostrar_noticia = document.getElementById('noticias');
            let div = document.createElement('noticias');
            
            div.innerHTML = `<br><img style="max-width:800px" src=${a.urlToImage}><br><p>${a.title}</p><p>${a.description}</p><p>${a.url}</p>`;
            document.getElementById('noticias').innerHTML = dato.mensaje;
            mostrar_noticia.appendChild(div);
                })

        })
        .catch(error => console.error('Error al refrescar:', error));

        });

    })

    .catch(error => console.error('Error en las noticias', error));

});
