Terminal.escribir("Obteniendo el próximo feriado en Argentina...")
const feriados = await obtenerJson("https://api.argentinadatos.com/v1/feriados/")
const proximoFeriado = calcularProximoFeriado(feriados)

Terminal.escribir("Próximo feriado:")
Terminal.escribir("Fecha: " + proximoFeriado.fecha)
Terminal.escribir("Nombre: " + proximoFeriado.nombre)