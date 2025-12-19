var tareas=[
{titulo: "EDO",estado:false,fn_estado:function(){
        if(this.estado==true){
            return "Tarea completada"
        }else{
            return "Tarea pendiente"
        }
    }},
{titulo: "WEB",estado:true,fn_estado:function(){
        if(this.estado==true){
            return "Tarea completada"
        }else{
            return "Tarea pendiente"
        }
    }},
{titulo: "CALCULO",estado:true,fn_estado:function(){
        if(this.estado==true){
            return "Tarea completada"
        }else{
            return "Tarea pendiente"
        }
    }},


];

var btn_mostar_tareas=document.getElementById('btn_mostar_tareas');
var contenedor=document.getElementById('contenedor');
var contenedor=document.getElementById('contenedor_tareas');

var tareas_completas=0;
var tareas_pendientes=0;

btn_mostar_tareas.addEventListener('click',function(){

    contenedor.innerHTML="";
    tareas_completas=0;
    tareas_pendientes=0;

    let lista_tareas=document.createElement('ul');
    let header_tarea=document.createElement('li');
    header_tarea.innerHTML="Tareas";
    lista_tareas.appendChild(header_tarea);

    let lista_estado=document.createElement('ul');
    let header_estado=document.createElement('li');
    header_estado.innerHTML="Estado";
    lista_estado.appendChild(header_estado);

    for(let i=0;i<3;i++){
        let li_tarea=document.createElement('li');
        li_tarea.innerHTML=tareas[i].titulo;
        lista_tareas.appendChild(li_tarea);

        let li_estado=document.createElement('li');
        li_estado.innerHTML=tareas[i].fn_estado();
        lista_estado.appendChild(li_estado);
    }

    contenedor.appendChild(lista_tareas);
    contenedor.appendChild(lista_estado);

    Mostrar_Tareas();
    contarCompletadas();
    contarPendientes();
});

function Mostrar_Tareas(){

    let p=document.createElement('p');
    p.innerHTML="Listado de tareas:";
    contenedor.appendChild(p);
}

function contarCompletadas(){
    for(let i=0;i<3;i++){
        if(tareas[i].estado==true){
            tareas_completas++;
        }
    }
    let parrafo_tareas=document.createElement('p');
    parrafo_tareas.innerHTML="Tareas completadas: " + tareas_completas;
    contenedor.appendChild(parrafo_tareas);
}

function contarPendientes(){
    for(let i=0;i<3;i++){
        if(tareas[i].estado==false){
            tareas_pendientes++;
        }
    }
    let p=document.createElement('p');
    p.innerHTML="Tareas pendientes: " + tareas_pendientes;
    contenedor.appendChild(p);
}
