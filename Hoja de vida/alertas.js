
document.addEventListener('DOMContentLoaded', function() {
  Swal.fire({
    title: '¡Bienvenido/a apreciado lector! ',
    text: 'Gracias por visitar mi hoja de vida. Espero serle de interés',
    icon: 'success',
    confirmButtonText: 'Observa',
    timer: 8000, 
    timerProgressBar: true 
    
  });
  
  
});



function mostrarContacto() {
        Swal.fire({
  icon: "info",
  title: "Contactame",
   html: '<b>Correo: </b><a href="mailto:aleja090511@gmail.com">aleja090511@gmail.com</a> <br><b>Teléfono:</b> +57 300 1181555 <br><b>Ciudad:</b> La Ceja Antioquia',
            icon: 'info',
  footer: "<h1>Encuentrame</h1><a href='https://github.com/magoaleja-prog\'>En github</a>",
 customClass: {
    popup: 'mi-alerta-personalizada'}
        });
       
  
    }

 function itapp() {
       Swal.fire({
  title: "ITAPP",
  imageUrl: "iconos/itapp.jpeg",
  imageWidth: 500,
  imageHeight: 200,
  footer:'<h1>Instituto técnico</h1><a href="https://itapp.edu.co/" target="blank">Sitio web oficial</a>',
  customClass: {
    popup: 'mi-alerta-personalizada'}
  

});

    }



function lp() {
       Swal.fire({
  title: "ITAPP",
  imageUrl: "iconos/lp.jpeg",
  imageWidth: 200,
  imageHeight: 200,
  footer:'<h1>Institución educativa</h1><a href="https://www.ielapazlaceja.edu.co/" target="blank">Sitio web oficial</a>',
  customClass: {
    popup: 'mi-alerta-personalizada'}
  

});

    }


    function verProyecto() {
       Swal.fire({
  title: "Mi proyecto",
  text: 'Mi proyecto de grado consiste en un sistema dónde el administrador, como un coordinador de la institución, inicia sesión y con solo pasar un QR o anotar el documento de quienes llegaron tarde, guardará registros y podrá consultarlos de diferentes formas, además cada estudiante, acudiente o docente puede ver las novedades y si se trata de un nuevo alumno la página genera automaticamente su QR.',
  imageUrl: "iconos/proyecto.png",
  footer:'Actualmente no tiene un dominio abierto, ya que la institución está utilizando el proyecto porque lo doné a ellos.',
  imageWidth: 400,
  imageHeight: 200,
  customClass: {
    popup: 'mi-alerta-personalizada'
  
  }
  

});

    }
    
     

     
    
let i = 0;
function mostrarCursos() {
    
    if (i >=4) i=0; 
const cursos = [
  ['-Tecnología de la información y las comunicaciones', '-SENA (2020)'],
  ['Formación de ensamble músical', '-FILARMED (2023)'],
  ['Microbiología, riesgos, cultivos microscopicos y observación', '-Particular(2025)'],
  ['-Inglés Nivel medio-alto', '-EAFIT(2026) '],
  
];


    Swal.fire( {
        
        title: '<span style="font-size: 18px;">'+cursos[i][0]+'</span>',
        text: cursos[i][1],
        confirmButtonText: i < 3 ? 'Siguiente' : '¡Listo!',
        customClass: {
    popup: 'mi-alerta-personalizada'}

      }).then(() => {
    
      i++;

      if (i<4) mostrarCursos();
      });
      
  }
    
  
    function mostrarHabs(){
Swal.fire({
  icon: "warning",
  title: "Destaco con:",
  html: "<ul style=' padding-left:0; text-align:left; padding:4px 0; line height:1.8; margin:0;' type='disc'> <li>Frontend básico</li>  <li>Backend medio</li>  <li>Actividades culturales</li>  <li>Trabajo en equipo</li>   <li>Comunicación asertiva</li>   <li>Responsabilidad</li>  <li>Sentido de pertenencia</li> <ul><brr><hr>",
  footer: "Además de mi creatividad",
   customClass: {
    popup: 'mi-alerta-personalizada'
  }
});
}
    
function mostrarAspi() {
  Swal.fire({
    title: 'Lo que quiero construir',
    text: '¿Qué te gustaría saber primero?',
    showDenyButton: true,
    confirmButtonText: '📚 Estudiar',
    denyButtonText: '💼 Trabajar',
    customClass: {
    popup: 'mi-alerta-personalizada'
  
  }
  }).then(resp => {
    if (resp.isConfirmed) {
      Swal.fire({
        title: '📚 Estudiar',
        html: 'Me gustaría estudiar ingeniería en sistemas y también licenciatura en idioma extranjero.<br><br><br>"Aprender es el mejor camino para lograr lo soñado."',
        confirmButtonText: 'Y también trabajar'
      }).then(() => {
        Swal.fire({
          title: '💼 Trabajar',
          html: 'Me gustaría ser docente, ya sea de sistemas e infórmatica o de ingles, pero me interesaría mucho ocupar un cargo en el campo tecnológico como desarrolladrora, ingeniera de calidad o especialista en ciberseguridad <br><br><br>"No pido el camino fácil,<br>pido fuerzas para caminarlo."',
          confirmButtonText: 'Gracias por escucharme',
          customClass: {
          popup: 'mi-alerta-personalizada'}
        })
      })
    }
    if (resp.isDenied) {
      Swal.fire({
        title: '💼 Trabajar',
        html: 'Me gustaría ser docente, ya sea de sistemas e infórmatica o de ingles, pero me interesaría mucho ocupar un cargo en el campo tecnológico como desarrolladrora, ingeniera de calidad o especialista en ciberseguridad <br><br><br>"No pido el camino fácil,<br>pido fuerzas para caminarlo."',
        confirmButtonText: 'pero antes tendré que estudiar'
      }).then(() => {
        Swal.fire({
          title: '📚 Estudiar',
          html: 'Me gustaría estudiar ingeniería en sistemas y también licenciatura en idioma extranjero.<br><br><br>"Aprender es el mejor camino para lograr lo soñado."',
          confirmButtonText: 'Gracias por escucharme',
          customClass: {
          popup: 'mi-alerta-personalizada'}
        })
      })
    }
  })
}


function cerrar() {
  Swal.fire({
    title:'Gracias por observar',
    text:'Ten un gran día.',
    icon:'warning',
    confirmButtonText:'Cerrar',
    denyButtonText:'Seguir mirando',
}).then ((resultado)=> {
  if (resultado.isConfirmed){
    window.close();
    }
})
}