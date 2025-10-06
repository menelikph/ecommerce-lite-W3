// --- 2.1. Definición de Tipos (Enums y Tipos Literales) ---

// Tipos literales para las propiedades que solo tienen un conjunto limitado de valores.
export type Currency = 'COP' | 'USD';
export type UserRole = 'admin' | 'viewer';
export type Category = 'Electronics' | 'Apparel' | 'Home' | 'Books' | 'Sports';

// --- 2.2. Interfaz Product ---

export interface Product {
    id: number; // Siempre es útil tener un identificador único
    name: string;
    brand: string;
    quantity: number; 
    price: number;
    currency: Currency;
    isActive: boolean; 

    // Propiedades adicionales
    category: Category;
    imageUrl: string;
    createdAt: Date;
}

// --- 2.3. Interfaz User ---

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    
    // Propiedad de Rol
    role: UserRole;

    // Propiedades anidadas de Dirección (Address)
    address: {
        street: string;
        city: string;
        country: string;
        zipCode: string;
    };
    
    // Otras propiedades útiles
    phoneNumber: string;
    isVerified: boolean;
}

// --- 2.4. Datos de Muestra (Sample Data) ---

export const productData: Product[] = [
    {
        id: 1,
        name: 'Laptop Gamer X1',
        brand: 'TechPro',
        quantity: 12,
        price: 1500,
        currency: 'USD',
        isActive: true,
        category: 'Electronics',
        // Imagen de una laptop genérica
        imageUrl: 'https://picsum.photos/seed/laptop/300/200',
        createdAt: new Date('2024-01-15T10:00:00Z'),
    },
    {
        id: 2,
        name: 'Camiseta Algodón Orgánico',
        brand: 'EcoWear',
        quantity: 50,
        price: 85000,
        currency: 'COP',
        isActive: true,
        category: 'Apparel',
        // Imagen de ropa genérica
        imageUrl: 'https://picsum.photos/seed/tshirt/300/200',
        createdAt: new Date('2024-02-20T11:30:00Z'),
    },
    {
        id: 3,
        name: 'Smartwatch V2',
        brand: 'WearFit',
        quantity: 25,
        price: 120,
        currency: 'USD',
        isActive: true,
        category: 'Electronics',
        // Imagen de un reloj inteligente
        imageUrl: 'https://picsum.photos/seed/watch/300/200',
        createdAt: new Date('2024-03-05T14:45:00Z'),
    },
    {
        id: 4,
        name: 'Libro: El Viaje del Héroe',
        brand: 'FicciónPress',
        quantity: 100,
        price: 55000,
        currency: 'COP',
        isActive: true,
        category: 'Books',
        // Imagen de libros
        imageUrl: 'https://picsum.photos/seed/book/300/200',
        createdAt: new Date('2024-04-01T09:15:00Z'),
    },
    {
        id: 5,
        name: 'Silla Ergonómica Pro',
        brand: 'ComfyHome',
        quantity: 8,
        price: 250,
        currency: 'USD',
        isActive: true,
        category: 'Home',
        // Imagen de una silla de oficina
        imageUrl: 'https://picsum.photos/seed/chair/300/200',
        createdAt: new Date('2024-05-10T16:20:00Z'),
    },
    {
        id: 6,
        name: 'Zapatillas Running Pro',
        brand: 'Speedster',
        quantity: 30,
        price: 350000,
        currency: 'COP',
        isActive: true,
        category: 'Sports',
        // Imagen de zapatillas deportivas
        imageUrl: 'https://picsum.photos/seed/shoes/300/200',
        createdAt: new Date('2024-06-18T12:05:00Z'),
    },
    {
        id: 7,
        name: 'Monitor 4K UltraWide',
        brand: 'ViewMax',
        quantity: 5,
        price: 450,
        currency: 'USD',
        isActive: true,
        category: 'Electronics',
        // Imagen de un monitor
        imageUrl: 'https://picsum.photos/seed/monitor/300/200',
        createdAt: new Date('2024-07-01T08:00:00Z'),
    },
    {
        id: 8,
        name: 'Chaqueta Impermeable',
        brand: 'TrailBlazer',
        quantity: 20,
        price: 180000,
        currency: 'COP',
        isActive: true,
        category: 'Apparel',
        // Imagen de una chaqueta
        imageUrl: 'https://picsum.photos/seed/jacket/300/200',
        createdAt: new Date('2024-08-05T17:50:00Z'),
    },
    {
        id: 9,
        name: 'Batería de Cocina 10pzs',
        brand: 'KitchenMaster',
        quantity: 15,
        price: 110,
        currency: 'USD',
        isActive: true,
        category: 'Home',
        // Imagen de utensilios de cocina
        imageUrl: 'https://picsum.photos/seed/kitchen/300/200',
        createdAt: new Date('2024-09-12T09:30:00Z'),
    },
    {
        id: 10,
        name: 'Novela Histórica',
        brand: 'HistoryTales',
        quantity: 75,
        price: 48000,
        currency: 'COP',
        isActive: true,
        category: 'Books',
        // Imagen de un libro antiguo
        imageUrl: 'https://picsum.photos/seed/historybook/300/200',
        createdAt: new Date('2024-10-01T15:10:00Z'),
    },
    {
        id: 11,
        name: 'Balón de Fútbol Profesional',
        brand: 'GoalSport',
        quantity: 40,
        price: 45,
        currency: 'USD',
        isActive: true,
        category: 'Sports',
        // Imagen de un balón
        imageUrl: 'https://picsum.photos/seed/soccerball/300/200',
        createdAt: new Date('2024-11-03T11:55:00Z'),
    },
    {
        id: 12,
        name: 'Mouse Inalámbrico Silencioso',
        brand: 'ErgoMice',
        quantity: 60,
        price: 25,
        currency: 'USD',
        isActive: true,
        category: 'Electronics',
        // Imagen de un mouse
        imageUrl: 'https://picsum.photos/seed/mouse/300/200',
        createdAt: new Date('2024-12-07T13:40:00Z'),
    },
    {
        id: 13,
        name: 'Pantalón Cargo Casual',
        brand: 'UrbanStyle',
        quantity: 35,
        price: 120000,
        currency: 'COP',
        isActive: true,
        category: 'Apparel',
        // Imagen de pantalones
        imageUrl: 'https://picsum.photos/seed/pants/300/200',
        createdAt: new Date('2025-01-20T10:25:00Z'),
    },
    {
        id: 14,
        name: 'Mesa Auxiliar Madera',
        brand: 'WoodCraft',
        quantity: 18,
        price: 75,
        currency: 'USD',
        isActive: true,
        category: 'Home',
        // Imagen de una mesa
        imageUrl: 'https://picsum.photos/seed/table/300/200',
        createdAt: new Date('2025-02-14T14:15:00Z'),
    },
    {
        id: 15,
        name: 'Set de Mancuernas Ajustables',
        brand: 'FitGear',
        quantity: 22,
        price: 450000,
        currency: 'COP',
        isActive: true,
        category: 'Sports',
        // Imagen de pesas
        imageUrl: 'https://picsum.photos/seed/dumbbells/300/200',
        createdAt: new Date('2025-03-01T16:35:00Z'),
    },
    {
        id: 16,
        name: 'Disco Duro Externo 2TB',
        brand: 'StoragePro',
        quantity: 45,
        price: 80,
        currency: 'USD',
        isActive: true,
        category: 'Electronics',
        // Imagen de un disco duro
        imageUrl: 'https://picsum.photos/seed/hdd/300/200',
        createdAt: new Date('2025-04-05T09:00:00Z'),
    },
];

export const userData: User[] = [
    {
        id: 101,
        firstName: 'Andrés',
        lastName: 'Gómez',
        email: 'andres.gomez@ecommerce.com',
        role: 'admin',
        address: {
            street: 'Carrera 45 # 10-23',
            city: 'Medellín',
            country: 'Colombia',
            zipCode: '050010',
        },
        phoneNumber: '+573001234567',
        isVerified: true,
    },
    {
        id: 102,
        firstName: 'Sofía',
        lastName: 'Rodríguez',
        email: 'sofia.rodriguez@viewers.com',
        role: 'viewer',
        address: {
            street: 'Avenida Siempre Viva 742',
            city: 'Bogotá',
            country: 'Colombia',
            zipCode: '110111',
        },
        phoneNumber: '+573109876543',
        isVerified: true,
    },
    {
        id: 103,
        firstName: 'Carlos',
        lastName: 'Pérez',
        email: 'carlos.perez@ecommerce.com',
        role: 'admin',
        address: {
            street: '34 Oak St',
            city: 'Miami',
            country: 'USA',
            zipCode: '33101',
        },
        phoneNumber: '+13055551234',
        isVerified: false,
    },
    {
        id: 104,
        firstName: 'Laura',
        lastName: 'Martínez',
        email: 'laura.martinez@viewers.com',
        role: 'viewer',
        address: {
            street: 'Calle de la Luna 12',
            city: 'Cali',
            country: 'Colombia',
            zipCode: '760042',
        },
        phoneNumber: '+573204445566',
        isVerified: true,
    },
    {
        id: 105,
        firstName: 'David',
        lastName: 'Smith',
        email: 'david.smith@viewers.com',
        role: 'viewer',
        address: {
            street: '10 Downing St',
            city: 'New York',
            country: 'USA',
            zipCode: '10001',
        },
        phoneNumber: '+12127778899',
        isVerified: true,
    },
];