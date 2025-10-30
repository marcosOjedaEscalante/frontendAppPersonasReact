import type { Persona } from "../models/Persona"

interface PersonaDetailProps {
    persona: Persona;
    handlerEliminar: (rut: string) => void;
    handlerPersonaSelected: (persona: Persona) => void;
}

export const PersonaDetail = ({handlerPersonaSelected ,handlerEliminar, persona }: PersonaDetailProps) => {
    return (
        <tr>
            <td>{persona.rut}</td>
            <td>{persona.nombre}</td>
            <td>{persona.apellido}</td>
            <td>{persona.direccion?.calle}</td>
            <td>{persona.direccion?.comuna}</td>
            <td>{persona.direccion?.region}</td>
            <td><button className="btn btn-primary" onClick={() => handlerPersonaSelected(persona)}>Actualizar</button></td>
            <td><button className="btn btn-danger" onClick={() => handlerEliminar(persona.rut)}>ELiminar</button></td>
        </tr>
    )
}