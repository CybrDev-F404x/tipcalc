// src/types/index.ts
export type MenuItem = {
    // Definimos la estructura de un item del menu
    id: number,
    name: string,
    price: number,
}

// Type que extiende MenuItem para incluir la cantidad
export type OrderItem = MenuItem & {
    // Agregamos la propiedad quantity
    quantity: number,
}
