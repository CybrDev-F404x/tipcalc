// Formatea un numero como moneda en dls estadounidenses (USD)
export function formatCurrency(quantity: number) {
    // Usamos la API Intl.NumberFormat para formatear el numero como moneda
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(quantity); // Retornamos el numero formateado
}