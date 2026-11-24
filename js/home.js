async function cargarDatosPareja() {
    try {
        const respuesta = await fetch('./assets/data/test_data.json');
        
        if (!respuesta.ok) {
            throw new Error('No se pudo cargar el archivo de datos');
        }

        const datos = await respuesta.json();
        
        // Accediendo a los nombres
        const nombre1 = datos["Persona 1"].Nombre; // "Chelsea"
        const nombre2 = datos["Persona 2"].Nombre; // "Luis"

        // Accediendo a la fecha de aniversario
        const anioAniversario = datos["Fecha de Aniversario"]["Año"];
        const mesAniversario = datos["Fecha de Aniversario"]["Mes"];
        const diaAniversario = datos["Fecha de Aniversario"]["Dia"];

        console.log(`Vínculo: ${datos.Vinculo}`);
        console.log(`Pareja: ${nombre1} & ${nombre2}`);
        console.log(`Aniversario: ${diaAniversario}/${mesAniversario}/${anioAniversario}`);

        // Ejemplo de uso para calcular la fecha de aniversario exacta en JS (los meses en JS van de 0 a 11)
        const fechaAniversarioObj = new Date(anioAniversario, mesAniversario - 1, diaAniversario);
        console.log("Objeto fecha creado:", fechaAniversarioObj);

    } catch (error) {
        console.error("Hubo un error al cargar el JSON:", error);
    }
}

cargarDatosPareja();