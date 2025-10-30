import { useEffect, useState } from "react";
import { Persona } from "../models/Persona";

interface PersonaFormProps {
    handlerAdd: (persona: Persona) => void;
    personaSelected: Persona;
}

export const PersonaForm = ({ personaSelected, handlerAdd }: PersonaFormProps) => {
    const persona: Persona = new Persona();
    const initialDataForm = persona;
    const [personaForm, setPersonaForm] = useState<Persona>(initialDataForm);
    const { calle, comuna, region } = personaForm.direccion || { calle: '', comuna: '', region: '' };
    const { rut, nombre, apellido, fechaNacimiento } = personaForm;

    useEffect(() => {
        setPersonaForm(personaSelected);
    }, [personaSelected]);

    return (
        <>
            <h2>Persona Form</h2>
            <form onSubmit={(event) => {
                event.preventDefault();
                if (!rut || !nombre || !apellido || !calle || !comuna || !region || !fechaNacimiento) {
                    alert('Todos los campos deben estar llenos');
                    return;
                }
                console.log(persona);

                handlerAdd(personaForm);
                setPersonaForm(initialDataForm);
            }}>
                <div className="my-1">
                    <input placeholder="Rut" className="form-control" type="text" name="rut" value={rut} onChange={(event) => setPersonaForm({
                        ...personaForm, rut: event.target.value
                    })} />
                </div>
                <div className="my-1">
                    <input placeholder="Nombre" className="form-control" type="text" name="nombre" value={nombre} onChange={(event) => setPersonaForm({
                        ...personaForm, nombre: event.target.value
                    })} />
                </div>
                <div className="my-1">
                    <input placeholder="Apellido" className="form-control" type="text" name="apellido" value={apellido} onChange={(event) => setPersonaForm({
                        ...personaForm, apellido: event.target.value
                    })} />
                </div>
                <div className="my-1">
                    <input placeholder="Fecha Nacimiento" className="form-control" type="date" name="fechaNacimiento" value={fechaNacimiento} onChange={(event) => setPersonaForm({
                        ...personaForm, fechaNacimiento: event.target.value
                    })} />
                </div>
                <div className="my-1">
                    <input placeholder="Calle" className="form-control" type="text" name="calle" value={calle} onChange={(event) => setPersonaForm({
                        ...personaForm,
                        direccion: {
                            ...(personaForm.direccion || { calle: '', comuna: '', region: '' }),
                            calle: event.target.value
                        }
                    })} />
                </div>
                <div className="my-1">
                    <input placeholder="Comuna" className="form-control" type="text" name="comuna" value={comuna} onChange={(event) => setPersonaForm({
                        ...personaForm,
                        direccion: {
                            ...(personaForm.direccion || { calle: '', comuna: '', region: '' }),
                            comuna: event.target.value
                        }
                    })} />
                </div>
                <div className="my-1">
                    <input placeholder="Región" className="form-control" type="text" name="region" value={region} onChange={(event) => setPersonaForm({
                        ...personaForm,
                        direccion: {
                            ...(personaForm.direccion || { calle: '', comuna: '', region: '' }),
                            region: event.target.value
                        }
                    })} />
                </div>
                <button className="btn btn-success" type="submit">Guardar</button>
            </form>
        </>
    )
}