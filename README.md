# Calculadora de Propina y Consumo

Aplicación web desarrollada en React + TypeScript para calcular el total a pagar en un restaurante, incluyendo la propina, de manera rápida y sencilla.

## Características

- Selección de productos de un menú dinámico.
- Cálculo automático de subtotal, propina (10%, 20%, 30%) y total.
- Visualización y edición del pedido en tiempo real.
- Interfaz moderna y responsiva con TailwindCSS.

##  Ver el Proyecto

Puedes ver la versión desplegada y en vivo de la tienda de guitarras en el siguiente enlace:
<br>
[TipCalc](https://tipcalc-b54b1d.netlify.app/)

## Tecnologías utilizadas

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [TailwindCSS](https://tailwindcss.com/)
- [SweetAlert2](https://sweetalert2.github.io/)

## Instalación y uso

1. Clona el repositorio:
	```bash
	git clone https://github.com/CybrDev-F404x/tipcalc.git
	cd calculadora_propina
	```
2. Instala las dependencias:
	```bash
	npm install
	```
3. Inicia el servidor de desarrollo:
	```bash
	npm run dev
	```
4. Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## Estructura del proyecto

- `src/components/`: Componentes principales de la UI (menú, pedido, totales, propina).
- `src/data/db.ts`: Datos del menú.
- `src/hooks/useOrder.ts`: Lógica de gestión del pedido y propina.
- `src/helpers/`: Funciones auxiliares.
- `src/types/`: Tipos TypeScript usados en la app.

## Scripts disponibles

- `npm run dev`: Inicia el entorno de desarrollo.
- `npm run build`: Compila la aplicación para producción.
- `npm run preview`: Previsualiza la app de producción.
- `npm run lint`: Ejecuta el linter.
