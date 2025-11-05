const tablero=document.querySelector('#tablero')

const datos=[{id:1,nombre:"sergio",correo:"sedagame@gmail.com"}]

const getDatos=()=>{

    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            if(datos.length<1){
                reject("sin datos")}
            else{
                resolve(datos)
            }
        })
    })
}

async function asincrona (){
    try{
        const datosAsicrona = await getDatos();
        console.log(datosAsicrona)
        mostrarPantalla(datosAsicrona[0])
    }catch(error){console.log(error)}
}

const mostrarPantalla=(datos)=>{
    const tablaNombre=document.createElement('p')
    const tablaCorreo=document.createElement('p')
    tablaNombre.textContent=datos.nombre
    tablaCorreo.textContent=datos.correo
    tablero.append(tablaNombre,tablaCorreo)
}

tablero.addEventListener('submit',event=>{
    setTimeout(() => {
    asincrona()
    }, 2000);
    event.preventDefault()
})

