//ESTE ARCHIVO SERIA EL INDEX.JS

//npm init : ejecuta diferentes aspectos
//instalar librerias?

//npmjs.com ----> librerias de efectos 
//sera guardada en un archivo llamado package.json

//para activar la funcion de improtar y exportar se debe agregar al archivo json "type" : "Module"


import { faker } from '@faker-js/faker' //dependencia  faker
import {saludar} from './funcionesEspeciales.js' //importa los archivos del otro archivo (en esta caso funciones especiales) que esta exportando
import lodash from 'lodash'

saludar('Juan Pablo')

const randomName = faker.person.fullName(); // Rowan Nikolaus
const randomEmail = faker.internet.email(); // Kassandra.Haley@erich.biz
const randomAnimal = faker.animal.cat()


const array = [1] //dependencia lodash
const other = lodash.concat(array, 2, [3], [[4]], [1,2,3,4,5,6])
console.log(other)

console.log(randomName, randomEmail)
console.log(randomAnimal)

