import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

interface CoffeeMenu {
    id: number;
    name: string;
    price: string;
    description: string;
    img: string | null;
    created_at?: string;
}

interface Props {
    coffeemenu: CoffeeMenu[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({ coffeemenu }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Coffees</CardTitle>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="30"
                                height="30"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                className="lucide lucide-coffee-icon lucide-coffee"
                            >
                                <path d="M10 2v2" />
                                <path d="M14 2v2" />
                                <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
                                <path d="M6 2v2" />
                            </svg>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{coffeemenu.length}</div>
                            <p className="text-xs text-muted-foreground">Available coffee items</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Best Seller</CardTitle>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="30"
                                height="30"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                className="lucide lucide-spotlight-icon lucide-spotlight"
                            >
                                <path d="M15.295 19.562 16 22" />
                                <path d="m17 16 3.758 2.098" />
                                <path d="m19 12.5 3.026-.598" />
                                <path d="M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z" />
                                <path d="M8 9V2" />
                            </svg>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{coffeemenu.length > 0 ? coffeemenu[0].name : 'No items'}</div>
                            <p className="text-xs text-muted-foreground">Most popular coffee</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Most Expensive</CardTitle>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="30"
                                height="30"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                className="lucide lucide-philippine-peso-icon lucide-philippine-peso"
                            >
                                <path d="M20 11H4" />
                                <path d="M20 7H4" />
                                <path d="M7 21V4a1 1 0 0 1 1-1h4a1 1 0 0 1 0 12H7" />
                            </svg>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                ₱{coffeemenu.length > 0 ? Math.max(...coffeemenu.map((c) => parseFloat(c.price))).toFixed(2) : '0.00'}
                            </div>
                            <p className="text-xs text-muted-foreground">Highest priced coffee</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Coffee Menu Grid */}
                <div className="mt-6">
                    <h2 className="mb-4 text-center text-2xl font-semibold text-gray-900 dark:text-white">Coffee Menu</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {coffeemenu.map((coffee) => (
                            <Card key={coffee.id} className="overflow-hidden transition-shadow hover:shadow-lg">
                                <div className="aspect-video w-full overflow-hidden">
                                    {coffee.img ? (
                                        <img
                                            className="h-full w-full object-cover"
                                            src={coffee.img.startsWith('http') ? coffee.img : `/storage/${coffee.img}`}
                                            alt={coffee.name}
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                                            }}
                                        />
                                    ) : (
                                        <img
                                            className="h-full w-full object-cover"
                                            src="https://via.placeholder.com/300x200?text=No+Image"
                                            alt={coffee.name}
                                        />
                                    )}
                                </div>
                                <CardContent className="p-4">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900 dark:text-white">{coffee.name}</h3>
                                            <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">{coffee.description}</p>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between">
                                        <Badge variant="secondary" className="text-sm font-medium">
                                            ₱{coffee.price}
                                        </Badge>
                                        <Badge variant="outline" className="text-xs">
                                            Available
                                        </Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
