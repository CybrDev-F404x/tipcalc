// Logica para manejar el estado del pedido

import { useState } from "react";
import Swal from "sweetalert2";
import type { MenuItem, OrderItem } from "../types";


export default function useOrder() {

  // hook personalizado para manejar el estado del pedido
  const [order, setOrder] = useState<OrderItem[]>([]) // Estado para manejar el pedido
  const [tip, setTip] = useState(0) // Estado para manejar la propina

  // Funcion para agregar item al pedido
  const addItem = (item : MenuItem) => {
    const itemExists = order.find(orderItem => orderItem.id === item.id) // Verificamos si el item ya existe en el pedido, buscando por id
    
    if(itemExists) {

        const updateOrder = order.map(orderItem => orderItem.id === item.id ? {... orderItem, 
          quantity: orderItem.quantity + 1} : orderItem)  // Si existe, actualizamos la cantidad

        setOrder(updateOrder) // Actualizamos el estado del pedido
      
    } else {
        // Si no existe, lo agregamos al pedido con cantidad 1
        const newItem = {...item, quantity: 1} // Creamos un nuevo item con cantidad 1
        
        // Agregamos el nuevo item al pedido
        setOrder([...order, newItem]) // Actualizamos el estado del pedido
    }
  }

  // Funcion para remover item del pedido
  const removeItem = (id : MenuItem['id']) => {
    setOrder(order.filter(item => item.id !== id)) // Filtramos el item por id y actualizamos el estado del pedido
  }

  const placeOrder = () => {
    
    // Mostramos una alerta de confirmacion usando SweetAlert2
    Swal.fire({
      title: "Pedido tomado",
      text: "Tu orden ha sido registrada correctamente.",
      icon: "success",
      timer: 2000,
      showConfirmButton: false,
    })

    // Seteamos el pedido y la propina a su estado inicial
    setOrder([]) // Limpiamos el pedido
    setTip(0) // Reseteamos la propina
  }
  
  return {
    order,
    tip,
    setTip,
    addItem,
    removeItem,
    placeOrder

  }
}