import { Persona } from '../models/Persona';
import { PersonaDetail } from './PersonaDetail';

interface PersonaGridProps {
    personas: Persona[];
    handlerPersonaSelected: (persona: Persona) => void;
    handlerEliminar: (rut: string) => void;
}

export const PersonaGrid = ({handlerPersonaSelected ,handlerEliminar, personas }: PersonaGridProps) => {
    return (
        <table className='table'>
            <thead>
                <tr>
                    <th className='col'>rut</th>
                    <th className='col'>nombre</th>
                    <th className='col'>apellido</th>
                    <th className='col'>calle</th>
                    <th className='col'>comuna</th>
                    <th className='col'>region</th>
                    <th className='col'>Actualizar</th>
                    <th className='col'>eliminar</th>
                </tr>
            </thead>
            <tbody>
                {
                    personas.map((persona: Persona) => (
                        <PersonaDetail handlerPersonaSelected={handlerPersonaSelected} handlerEliminar={handlerEliminar} key={persona.rut} persona={persona} />
                    ))
                }
            </tbody>
        </table>
    )
}