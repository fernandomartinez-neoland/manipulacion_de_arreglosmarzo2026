const ciudades=['madrid', "barcelona", "valencia", "bilbao", "zaragoza", "cadiz", "albacete"]
// colocamos en el console.log una variable de tipo arreglo (en este caso "ciudades") sin corchetes ya que al hacerlo asi imprimimos todo el arreglo con todos sus valores
console.log(ciudades)

// si colocamos dentro deel console.log la variable de tipo arreglo indicando con un corchete "[ ]" y dentro del corchete colocamos un numero O una variable cuyo valor es un numero, imprimiremos en consola el valor del arreglo en la posicion del numero

console.log(ciudades[3])

////////////////agregar un valor al final del arreglo////////////////////////

// el arreglo.push(valor) es para agregar un valor nuevo al final del arreglo en una posicion nueva
ciudades.push("jaen")

console.log(ciudades)

////////////////////////////agregar un valor al inicio del arreglo/////////////////////
// con la formula variable.unshift(valor) agregamos un valor nuevo a la posicion 0, rodando todos los valores anteriores 1 espacio

ciudades.unshift("cuenca");
console.log(ciudades)

/////////////////////////////////////eliminar un valor al final del arreglo////////////////
// con la formula variable.pop() eliminamos la ultima posicion del arreglo
ciudades.pop()
console.log(ciudades)


//////////////////////////////eliminar un valor al inicio del arreglo/////////////////
// con variable.shift() eliminamos la primera posicion del arreglo y reajustamos el resto del arreglo para que se adelante 1 espacio cada elemento
ciudades.shift()
console.log(ciudades)


//////////////////////////////////Eliminar 1 posicion [x] de un arreglo/////////////////
// se usa el splice para eliminar [x] cantidad de valores a partir de la posicion [x], esto con la formula variable.splice("posicion", "cantidad a eliminar" )
// si no se coloca el 2do parametro eliminara todo desde la posicion señalada en el 1er parametro hasta el final del arreglo
ciudades.splice(2, 1)
console.log(ciudades)


/////////////////////////invertir el orden de un arreglo///////////////////////
ciudades.reverse()
console.log(ciudades)

///////////////////////// convertir palabra en arreglo e invertirla/////////////////////

const palabra="hola"
// al colocar el split y darselo una variable, desglosamos la palabra como un array
const saludo=palabra.split("")
console.log(saludo)
// variable.reverse() invierte el orden de una variable
console.log(saludo.reverse())
const odulas=saludo.reverse()
// variable.join("") une todos los valores de un arreglo y lo convierte en 1 sola cadenad e caracteres
console.log(odulas.join(""))
