import { useEffect, useState } from "react";

import { Persona } from '../models/Persona';
import { actualizarPersona, crearPersona, eliminarPersona, listarPersonas } from "../services/PersonaService";
import { PersonaGrid } from "./PersonaGrid";
import { PersonaForm } from "./PersonaForm";

export const PersonaApp = () => {

    const [personas, setPersonas] = useState<Persona[]>([]);

    const [personaSelected, setPersonaSelected] = useState<Persona>({
        rut: '',
        nombre: '',
        apellido: '',
        fechaNacimiento: null,
        direccion: undefined
    });

    const getPersonas = async () => {
        const result = await listarPersonas();
        setPersonas(result?.data);
    }

    useEffect(() => {
        getPersonas();
    }, []);

    const handlerAddPersona = async (persona: Persona) => {
        console.log(persona);

        if (personas.filter((personaTemp) => persona.rut == personaTemp.rut).length > 0) {
            const response = await actualizarPersona(persona);
            setPersonas(personas.map((personaTemp) => {
                if (personaTemp.rut == response?.data?.rut) {
                    return { ...(response?.data ?? persona) }
                }
                return personaTemp;
            }));
        } else {
            const response = await crearPersona(persona);
            setPersonas([...personas, { ...response?.data ?? persona }]);
        }

    }

    const handlerEliminarPersona = (rut: String) => {
        console.log(rut);
        eliminarPersona(rut);
        setPersonas(personas.filter(persona => persona.rut != rut));
    }
    const handlerSelectedPersona = (persona: Persona) => {
        setPersonaSelected({ ...persona });
    }
    return (
        <div className="container my-4" style={{ width: '100%' }}>
            <h1 className="mx-auto">Persona App</h1>
            <div className="mx-auto">
                <div className="row">
                    <div className="col-4">
                        <PersonaForm handlerAdd={handlerAddPersona} personaSelected={personaSelected} />
                    </div>
                    <div className='col-8'>
                        <PersonaGrid personas={personas} handlerEliminar={handlerEliminarPersona} handlerPersonaSelected={handlerSelectedPersona} />
                    </div>
                </div>
            </div>
        </div>

    )
}