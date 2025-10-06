import { Product } from "@/data/mockData";

// 1. Interfaz de Propiedades (Props)
interface ProductCardProps {
  product: Product;
}

// Función de utilidad para formatear el precio
const formatPrice = (price: number, currency: "COP" | "USD") => {
  const locale = currency === "COP" ? "es-CO" : "en-US";
  const style = "currency";
  return new Intl.NumberFormat(locale, { style, currency }).format(price);
};

// 2. Componente Funcional. Usamos 'export default' para poder importarlo fácilmente.
const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="border border-gray-200 p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
      <div className="mb-4 rounded-md overflow-hidden h-36">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      {/* Nombre y Marca */}
      <h2 className="text-xl font-semibold mb-1 text-gray-800">
        {product.name}
      </h2>
      <p className="text-sm text-gray-500 mb-3">
        Marca: <span className="font-medium">{product.brand}</span>
      </p>

      {/* Precio */}
      <p className="text-2xl font-bold text-green-600 mb-3">
        {formatPrice(product.price, product.currency)}
      </p>

      {/* Detalles Adicionales */}
      <div className="text-sm space-y-1">
        <p>
          <span className="font-medium text-gray-600">Stock:</span>{" "}
          <span
            className={
              product.quantity < 10 ? "text-red-500" : "text-green-500"
            }
          >
            {product.quantity} unidades
          </span>
        </p>
        <p>
          <span className="font-medium text-gray-600">Estado:</span>{" "}
          <span className={product.isActive ? "text-blue-500" : "text-red-500"}>
            {product.isActive ? "Activo" : "Inactivo"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
