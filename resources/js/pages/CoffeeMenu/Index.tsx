import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { SquareCheckBig } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Coffee Menu',
        href: '/coffee-menu',
    },
];

interface CoffeeMenu {
    id: number;
    name: string;
    price: string;
    description: string;
    img: string | null;
}

interface PageProps {
    flash: {
        message?: string;
    };
    coffeemenu: CoffeeMenu[];
}

// Helper function to generate route URLs
function route(routeName: string, params?: any): string {
    const routes: { [key: string]: string } = {
        'coffee-menu.create': '/coffee-menu/create',
        'coffee-menu.edit': '/coffee-menu/{id}/edit',
        'coffee-menu.destroy': '/coffee-menu/{id}',
    };

    let url = routes[routeName] || routeName;
    if (params && url.includes('{id}')) {
        url = url.replace('{id}', params.toString());
    }
    return url;
}

export default function Index() {
    const { coffeemenu, flash } = usePage().props as PageProps;
    const [processing, setProcessing] = useState(false);

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Are you sure you want to delete "${name}"?`)) {
            setProcessing(true);
            router.delete(route('coffee-menu.destroy', id), {
                onFinish: () => setProcessing(false),
                onError: () => setProcessing(false),
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Coffee Menu" />
            <div className="m-4">
                <Link href={route('coffee-menu.create')}>
                    <Button>Add Coffee</Button>
                </Link>
            </div>
            <div className="m-4">
                {flash.message && (
                    <Alert>
                        <SquareCheckBig />
                        <AlertTitle>Notification!</AlertTitle>
                        <AlertDescription>{flash.message}</AlertDescription>
                    </Alert>
                )}
            </div>
            {coffeemenu.length > 0 && (
                <Table className="m-5 rounded-2xl shadow-2xl shadow-black/20">
                    <TableCaption className="rounded-2xl border-b border-gray-600 bg-gray-500 py-4 text-lg font-semibold text-white">
                        Coffee Menu
                    </TableCaption>
                    <TableHeader>
                        <TableRow className="rounded-md bg-gray-300 text-lg font-bold">
                            <TableHead className="w-[100px]">Name</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Image</TableHead>
                            <TableHead className="text-center">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {coffeemenu.map((coffee) => (
                            <TableRow key={coffee.id}>
                                <TableCell className="font-medium">{coffee.name}</TableCell>
                                <TableCell>₱{coffee.price}</TableCell>
                                <TableCell>{coffee.description}</TableCell>
                                <TableCell>
                                    {coffee.img ? (
                                        <img
                                            src={coffee.img.startsWith('http') ? coffee.img : `/storage/${coffee.img}`}
                                            alt={coffee.name}
                                            className="h-16 w-16 rounded object-cover"
                                        />
                                    ) : (
                                        'No Image'
                                    )}
                                </TableCell>
                                <TableCell className="text-center">
                                    <Link href={route('coffee-menu.edit', coffee.id)}>
                                        <Button className="mr-2 bg-blue-500 hover:bg-blue-700">Edit</Button>
                                    </Link>

                                    <Button
                                        disabled={processing}
                                        onClick={() => handleDelete(coffee.id, coffee.name)}
                                        className="bg-red-500 hover:bg-red-700"
                                    >
                                        Delete
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </AppLayout>
    );
}
