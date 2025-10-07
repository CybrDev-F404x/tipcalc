import type { Dispatch, SetStateAction} from "react";

const tipOptions = [
  {
    id: 'tip-10',
    value: .10,
    label: '10%'
  },
  {
    id: 'tip-20',
    value: .20,
    label: '20%'
  },
  {
    id: 'tip-30',
    value: .30,
    label: '30%'
  },
]

type TipPercentageProps = {
    setTip: Dispatch<SetStateAction<number>>, // Tipo para la funcion setTip que actualiza el estado de la propina
    tip: number // Propina seleccionada
  }


export default function TipPercentage( {setTip, tip} : TipPercentageProps) {
  return (
    <div >
        <h3 className="font-black text-2xl"> Propina </h3>

        <form >
            {tipOptions.map( options => (
                <div  key={options.id} className="flex gap-2">
                    <label htmlFor={options.id}> {options.label} </label>
                    <input 
                        id="{tip.id}"
                        type="radio"
                        name="tip"
                        value={options.value}
                        // Convertimos el valor a numero con el operador + antes de pasarlo a setTip
                        onChange={ e => setTip(+e.target.value)} // onchange se activa cuando el usuario selecciona una opcion
                        checked={tip === options.value} // Si la propina seleccionada es igual al valor de la opcion, el radio button se marca como seleccionado
                    />
                </div>
            ))}
        </form>
    </div>
  )
}
