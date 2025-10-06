// Importamos solo los datos (productData y userData)
import { productData, userData } from '@/data/mockData'; 

// Importamos el componente ProductCard de su nuevo archivo.
import ProductCard from '@/components/ProductCard'; 

// El archivo de la página es ahora una vista de alto nivel, fácil de entender.
export default function Home() {
    return (
        <main className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
                Catálogo de Productos - E-commerce Lite 🛒
            </h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                
                {/* La única lógica de renderizado aquí es la iteración de los datos */}
                {productData.map((product) => (
                    <ProductCard 
                        key={product.id}
                        product={product} 
                    />
                ))}

            </div>
            
            <hr className="my-10 border-gray-300" />
            
            <section className="mt-8 p-6 bg-gray-100 rounded-lg shadow-inner">
                <h2 className="text-2xl font-semibold mb-4 text-gray-700">Resumen de Datos</h2>
                <p className="text-gray-600">
                    Total de productos: <span className="font-bold">{productData.length}</span>. 
                    Total de usuarios: <span className="font-bold">{userData.length}</span>.
                </p>
            </section>
        </main>
    );
}