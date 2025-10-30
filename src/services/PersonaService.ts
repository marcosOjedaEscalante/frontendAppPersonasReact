import axios from 'axios';
import { Persona } from '../models/Persona';

const baseURL = 'http://localhost:8080/personas';

export const listarPersonas = async () => {
    try {
        const response = await axios.get(baseURL);
        return response;
    } catch (error) {
        console.log(error);
        return null;
    }
}

export const crearPersona = async (persona: Persona) => {
    try {
        const response = await axios.post(baseURL, persona);
        console.log(persona);
        return response;
    } catch (error) {
        console.log(error);
        return null;
    }
}

export const actualizarPersona = async (persona: Persona) => {
    try {
        const response = await axios.put(baseURL, persona);
        return response;
    } catch (error) {
        console.log(error);
        return null;
    }
}

export const eliminarPersona = async (rut: String) => {
    try {
        await axios.delete(`${baseURL}/rut/${rut}`);
    } catch (error) {
        console.log(error);
        
    }
}