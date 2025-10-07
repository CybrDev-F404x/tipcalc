import { useMemo } from "react"
import type { OrderItem } from "../types"
import { formatCurrency } from "../helpers"

// Definimos las props que recibe el componente
type OrderTotalsProps = {
    order: OrderItem[], // Array de items en el pedido
    tip: number, // Propina seleccionada
    placeOrder: () => void // Funcion para guardar el pedido. No retorna nada (void)
}

export default function OrderTotals({ order, tip, placeOrder }: OrderTotalsProps) {

    const subtotalAmount = useMemo(() => order.reduce( (total, item) => total + (item.quantity * item.price), 0 ) ,
    [order]) // Calculamos el subtotal del pedido usando useMemo para optimizar el rendimiento y recalculamos solo cuando el pedido cambia

    const tipAmount = useMemo(() => subtotalAmount * tip , [tip, order]) // Recalculamos solo cuando la propina o el pedido cambian

    const totalAmount = useMemo(() => subtotalAmount + tipAmount , [subtotalAmount, tipAmount]) // Recalculamos solo cuando el subtotal o la propina cambian

  return (
    <>
        <div className="space-y-3">
            <h2 className="font-black text-2xl"> Totales y Propinas: </h2>
            <p>
                Subtotal a pagar: {''}
                <span className="font-bold">{ formatCurrency(subtotalAmount) }</span>
            </p>

            <p>
                Propina: {''}
                <span className="font-bold"> { formatCurrency(tipAmount) } </span>
            </p>

            <p>
                Total a pagar: {''}
                <span className="font-bold"> {formatCurrency(totalAmount)} </span>
            </p>

        </div>

        <button
            className="bg-black hover:bg-teal-500 text-white w-full mt-5 p-3 font-bold 
            uppercase rounded disabled:opacity-30 disabled:cursor-not-allowed"
            disabled={totalAmount === 0} // Deshabilitamos el boton si el total es 0
            onClick={placeOrder} // Llamamos a la funcion placeOrder al hacer click
        >
            Guardar Orden
        </button>
    </>
  )
}
