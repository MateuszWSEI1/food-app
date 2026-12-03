import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of, throwError } from 'rxjs';
import { CuisineType, MenuCategory, Product, Restaurant } from '../models/restaurant.model';
import { Order, OrderStatus } from '../models/order.model';

// Baza danych po stronie "backendu" (poza komponentami i serwisami frontendu)
let dbRestaurants: Restaurant[] = [
  {
    id: 1,
    name: 'Burger House',
    description: 'Soczyste burgery ze 100% wołowiny i domowe frytki belgijskie.',
    cuisine: CuisineType.Burger,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
    rating: 4.8,
    deliveryTimeMin: 25,
    deliveryTimeMax: 40,
    deliveryFee: 8,
    minimumOrderValue: 35,
    address: 'ul. Rynek 12',
    isActive: true,
    menu: [
      {
        id: 101,
        name: 'Burgers',
        products: [
          {
            id: 1001,
            name: 'Classic Burger',
            description: 'Wołowina 200g, sałata, pomidor, pikle, autorski sos.',
            price: 32.0,
            imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
            isAvailable: true
          },
          {
            id: 1002,
            name: 'Cheeseburger',
            description: 'Wołowina 200g, podwójny ser cheddar, czerwona cebula, musztarda.',
            price: 35.0,
            imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400',
            isAvailable: true
          },
          {
            id: 1003,
            name: 'Bacon Truffle Burger',
            description: 'Wołowina 200g, chrupiący boczek, majonez truflowy, rukola.',
            price: 41.0,
            imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400',
            isAvailable: false
          }
        ]
      },
      {
        id: 102,
        name: 'Fries',
        products: [
          {
            id: 1004,
            name: 'French Fries',
            description: 'Chrupiące frytki belgijskie z solą morską.',
            price: 14.0,
            imageUrl: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400',
            isAvailable: true
          }
        ]
      },
      {
        id: 103,
        name: 'Drinks',
        products: [
          {
            id: 1006,
            name: 'Cola 0.33l',
            description: 'Schłodzony napój gazowany w puszce.',
            price: 8.0,
            isAvailable: true
          }
        ]
      }
    ]
  },
  {
    id: 2,
    name: 'Night Burger & Grill',
    description: 'Podwójne smash burgery i krążki cebulowe.',
    cuisine: CuisineType.Burger,
    imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600',
    rating: 4.3,
    deliveryTimeMin: 35,
    deliveryTimeMax: 50,
    deliveryFee: 10,
    minimumOrderValue: 40,
    address: 'ul. Nocna 4',
    isActive: false,
    menu: [
      {
        id: 201,
        name: 'Smash Burgers',
        products: [
          {
            id: 2001,
            name: 'Double Smash',
            description: 'Dwa cienkie kotlety wołowe, cheddar, sos firmowy.',
            price: 36.0,
            isAvailable: true
          }
        ]
      }
    ]
  },
  {
    id: 3,
    name: 'La Bella Pizza',
    description: 'Włoska pizza neapolitańska z pieca opalanego drewnem.',
    cuisine: CuisineType.Pizza,
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
    rating: 4.6,
    deliveryTimeMin: 30,
    deliveryTimeMax: 45,
    deliveryFee: 6,
    minimumOrderValue: 40,
    address: 'ul. Włoska 5',
    isActive: true,
    menu: [
      {
        id: 301,
        name: 'Pizza Klasyczna',
        products: [
          {
            id: 3001,
            name: 'Margherita',
            description: 'Sos pomidorowy San Marzano, mozzarella fior di latte, świeża bazylia.',
            price: 34.0,
            imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
            isAvailable: true
          },
          {
            id: 3002,
            name: 'Pepperoni',
            description: 'Sos pomidorowy, mozzarella, włoskie salami pepperoni.',
            price: 41.0,
            imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
            isAvailable: true
          }
        ]
      }
    ]
  },
  {
    id: 4,
    name: 'Pierogarnia Babci',
    description: 'Tradycyjne polskie pierogi lepione ręcznie oraz domowe zupy.',
    cuisine: CuisineType.Polska,
    imageUrl: 'https://images.unsplash.com/photo-1541696490-8744a5dc0228?w=600',
    rating: 4.9,
    deliveryTimeMin: 20,
    deliveryTimeMax: 35,
    deliveryFee: 5,
    minimumOrderValue: 30,
    address: 'ul. Główna 22',
    isActive: true,
    menu: [
      {
        id: 401,
        name: 'Pierogi (8 szt.)',
        products: [
          {
            id: 4001,
            name: 'Pierogi Ruskie',
            description: 'Farsz z twarogu, ziemniaków i karmelizowanej cebulki.',
            price: 26.0,
            isAvailable: true
          }
        ]
      }
    ]
  }
];

let dbOrders: Order[] = [
  {
    id: 'ORD-1001',
    userId: 'u-cust-1',
    restaurantId: 1,
    restaurantName: 'Burger House',
    items: [
      {
        product: {
          id: 1001,
          name: 'Classic Burger',
          description: 'Wołowina 200g, sałata, pomidor, pikle, autorski sos.',
          price: 32.0,
          isAvailable: true
        },
        quantity: 2
      }
    ],
    itemsTotal: 64.0,
    deliveryFee: 8.0,
    totalAmount: 72.0,
    status: 'W przygotowaniu',
    createdAt: '2026-04-10 18:30',
    customerData: {
      firstName: 'Jan',
      lastName: 'Kowalski',
      email: 'jan@kowalski.pl',
      phone: '600 700 800',
      street: 'ul. Kwiatowa',
      buildingNumber: '10',
      apartmentNumber: '4',
      postalCode: '30-001',
      city: 'Kraków',
      paymentMethod: 'BLIK'
    }
  }
];

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const { url, method, body } = req;

  // Obsługujemy tylko wywołania zaczynające się od /api/
  if (!url.startsWith('/api/')) {
    return next(req);
  }

  // Symulacja błędu sieciowego (np. gdy w URL pojawi się ?fail=true - przydatne do testów przycisku [Retry])
  if (url.includes('fail=true')) {
    return throwError(() => new Error('Simulated 500 Server Error')).pipe(delay(400));
  }

  // GET /api/restaurants
  if (url === '/api/restaurants' && method === 'GET') {
    const listWithoutMenu = dbRestaurants.map(({ menu, ...rest }) => ({ ...rest, menu: [] }));
    return of(new HttpResponse({ status: 200, body: listWithoutMenu })).pipe(delay(500));
  }

  // POST /api/restaurants (Admin create/update)
  if (url === '/api/restaurants' && method === 'POST') {
    const saved = body as Restaurant;
    const exists = dbRestaurants.some((r) => r.id === saved.id);
    dbRestaurants = exists
      ? dbRestaurants.map((r) => (r.id === saved.id ? saved : r))
      : [...dbRestaurants, saved];
    return of(new HttpResponse({ status: 200, body: saved })).pipe(delay(350));
  }

  // PATCH /api/restaurants/:id/toggle
  const toggleMatch = url.match(/^\/api\/restaurants\/(\d+)\/toggle$/);
  if (toggleMatch && method === 'PATCH') {
    const id = Number(toggleMatch[1]);
    dbRestaurants = dbRestaurants.map((r) =>
      r.id === id ? { ...r, isActive: !r.isActive } : r
    );
    const updated = dbRestaurants.find((r) => r.id === id);
    return of(new HttpResponse({ status: 200, body: updated })).pipe(delay(300));
  }

  // GET /api/restaurants/:id
  const restMatch = url.match(/^\/api\/restaurants\/(\d+)$/);
  if (restMatch && method === 'GET') {
    const id = Number(restMatch[1]);
    const found = dbRestaurants.find((r) => r.id === id);
    if (!found) {
      return throwError(() => new Error('Restaurant not found')).pipe(delay(300));
    }
    const { menu, ...details } = found;
    return of(new HttpResponse({ status: 200, body: { ...details, menu: [] } })).pipe(delay(400));
  }

  // GET /api/restaurants/:id/menus
  const menusMatch = url.match(/^\/api\/restaurants\/(\d+)\/menus$/);
  if (menusMatch && method === 'GET') {
    const id = Number(menusMatch[1]);
    const found = dbRestaurants.find((r) => r.id === id);
    const menus: MenuCategory[] = found ? found.menu : [];
    return of(new HttpResponse({ status: 200, body: menus })).pipe(delay(450));
  }

  // GET /api/menus/:id/categories
  const catMatch = url.match(/^\/api\/menus\/(\d+)\/categories$/);
  if (catMatch && method === 'GET') {
    const restId = Number(catMatch[1]);
    const found = dbRestaurants.find((r) => r.id === restId);
    return of(new HttpResponse({ status: 200, body: found ? found.menu : [] })).pipe(delay(350));
  }

  // GET /api/categories/:id/products
  const prodMatch = url.match(/^\/api\/categories\/(\d+)\/products$/);
  if (prodMatch && method === 'GET') {
    const catId = Number(prodMatch[1]);
    let products: Product[] = [];
    for (const r of dbRestaurants) {
      const cat = r.menu.find((c) => c.id === catId);
      if (cat) {
        products = cat.products;
        break;
      }
    }
    return of(new HttpResponse({ status: 200, body: products })).pipe(delay(300));
  }

  // GET /api/orders
  if (url === '/api/orders' && method === 'GET') {
    return of(new HttpResponse({ status: 200, body: dbOrders })).pipe(delay(450));
  }

  // POST /api/orders
  if (url === '/api/orders' && method === 'POST') {
    const created = body as Order;
    dbOrders = [created, ...dbOrders];
    return of(new HttpResponse({ status: 201, body: created })).pipe(delay(500));
  }

  // PATCH /api/orders/:id
  const orderPatchMatch = url.match(/^\/api\/orders\/([^/]+)$/);
  if (orderPatchMatch && method === 'PATCH') {
    const orderId = orderPatchMatch[1];
    const { status } = body as { status: OrderStatus };
    dbOrders = dbOrders.map((o) => (o.id === orderId ? { ...o, status } : o));
    const updated = dbOrders.find((o) => o.id === orderId);
    return of(new HttpResponse({ status: 200, body: updated })).pipe(delay(300));
  }

  return next(req);
};