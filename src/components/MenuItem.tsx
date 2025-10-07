import type { MenuItem } from "../types";

// Definimos las props que recibira el componente
type MenuItemProps = {
    item: MenuItem,
    addItem: (item: MenuItem) => void, // Funcion para agregar item al pedido, recibe un item del menu y no retorna nada
}

// Componente que representa un item del menu
export default function MenuItem({item, addItem} : MenuItemProps) { // props para obtener el item
  
  // Renderizamos el item del menu
  return (
    <button
      className="border-2 border-teal-400 hover:bg-teal-100 p-4 rounded-lg shadow-md w-full flex justify-between items-center"
      onClick={() => addItem(item)} // Llamamos a la funcion addItem al hacer click
    >

    <p>{item.name}</p>
    <p className="font-black">{item.price}</p>

    </button>
  )
}
