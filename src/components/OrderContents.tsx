import { formatCurrency } from "../helpers";
import type { MenuItem, OrderItem } from "../types";

// Definimos las props que recibe el componente
type OrderContentsProps = {
    order: OrderItem[],
    removeItem: (id: MenuItem['id']) => void // Funcion para remover item del pedido
}

// Componente para mostrar el contenido del pedido
export default function OrderContents({order, removeItem}: OrderContentsProps) { // Recibimos el array de items del pedido como prop
  return (
    <div>
        <h2 className="font-black text-4xl"> Consumo </h2>

        <div className="space-y-3 mt-10">
            {/* Iteramos sobre el array de items del pedido */}
            {order.map( item => ( // Renderizamos un div por cada item del pedido
                    <div 
                        key={item.id} 
                        className="border border-gray-400 p-3 rounded-lg flex justify-between items-center "
                    > 
                        <div>
                            <p className="text-xl">
                                {/* Mostramos el nombre, precio, cantidad y total por item */}
                                {item.name} - {formatCurrency(item.price)}
                            </p>
                            <p className="text-sm font-black">
                                Cantidad: {item.quantity} - {formatCurrency(item.price * item.quantity)}
                            </p>
                        </div>
                        

                        <button 
                            className="bg-red-500 h-6 w-6 rounded-full text-white font-black"
                            onClick={() => removeItem(item.id)} // Llamamos a la funcion para remover el item del pedido (callback)
                        > 
                            X 
                        </button>
                    </div>
                ))
            }
        </div>
    </div>
  )
}
