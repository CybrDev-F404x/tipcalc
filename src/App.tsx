import MenuItem from "./components/MenuItem";
import OrderContents from "./components/OrderContents";
import OrderTotals from "./components/OrderTotals";
import TipPercentage from "./components/TipPercentage";
import { menuItems } from "./data/db";
import useOrder from "./hooks/useOrder";

function App() {

  // Usamos el hook personalizado useOrder para manejar el estado del pedido
  const { order, tip, setTip, addItem, removeItem, placeOrder } = useOrder();

  return (
    <>
      <header className=" bg-teal-400 py-5">
        <h1 className="text-center text-4xl font-black">Calculadora de Propinas y Consumo</h1>
      </header>

      <main className="max-w-7xl mx-auto py-20 grid md:grid-cols-2 gap-10">
        <div className="p-5">
          
          <h2 className="font-black text-4xl">Menu</h2>

          <div className="space-y-2 mt-10">
            {menuItems.map( item => ( // Iteramos sobre el array de items del menu
              // Renderizamos el componente MenuItem por cada item del menu
              <MenuItem
                key={item.id}
                item={item}
                addItem={addItem}

              />
           ))}
          </div>

        </div>

        <div className="border border-dashed border-slate-300 p-5 rounded-lg space-y-10">
          {/* Renderizamos */}
          {order.length > 0 ? (
            <>
              <OrderContents
                order={order}
                removeItem={removeItem}
              />

              <TipPercentage 
                setTip={setTip}
                tip={tip}
              />

              <OrderTotals 
                order={order}
                tip={tip}
                placeOrder={placeOrder}
              />
            </>
          ) : (
            <p className="text-center"> la orden esta vacia </p> 
          )}

        </div>
      </main>
    </>
  )
}

export default App
