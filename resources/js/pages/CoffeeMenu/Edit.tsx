import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { CircleAlert } from 'lucide-react';

interface CoffeeMenu {
    id: number;
    name: string;
    price: string;
    description: string;
    img: string | null; // Changed from File to string (likely a URL/path)
}

type CoffeeFormData = {
    name: string;
    price: string;
    description: string;
    img: File | null;
    img_url: string;
};

interface Props {
    coffeemenu: CoffeeMenu;
}

export default function Edit({ coffeemenu }: Props) {
    const { data, setData, processing, errors } = useForm<CoffeeFormData>({
        name: coffeemenu.name,
        price: coffeemenu.price,
        description: coffeemenu.description,
        img: null, // Initialize as null since we're dealing with a file upload
        img_url: '', // Initialize as empty string
    });

    /*************  ✨ Windsurf Command ⭐  *************/
    /**
     * Handles the submission of the coffee update form.
     *
     * @param {React.FormEvent} e - The React form event.
     */
    /*******  1cc106e8-cbf8-4b3f-bd56-7ed1d2d95284  *******/ const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();

        router.post(
            route('coffee-menu.update', coffeemenu.id),
            {
                _method: 'PUT',
                name: data.name,
                price: data.price,
                description: data.description,
                img: data.img,
                img_url: data.img_url,
            },
            {
                forceFormData: true,
                onSuccess: () => {
                    console.log('Coffee updated successfully!');
                },
                onError: (errors) => {
                    console.log('Validation errors:', errors);
                },
            },
        );
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Edit a Coffee', href: `/coffee-menu/${coffeemenu.id}/edit` }]}>
            <Head title="Edit a Coffee" />
            <div className="w-8/12 p-4">
                <form onSubmit={handleUpdate} className="space-y-4">
                    {/* Display error */}
                    {Object.keys(errors).length > 0 && (
                        <Alert>
                            <CircleAlert className="h-4 w-4" />
                            <AlertTitle>Heads up!</AlertTitle>
                            <AlertDescription>
                                <ul>
                                    {Object.entries(errors).map(([key, message]) => (
                                        <li key={key}>{message as string}</li>
                                    ))}
                                </ul>
                            </AlertDescription>
                        </Alert>
                    )}

                    <div>
                        <Label htmlFor="coffee-name">Coffee Name</Label>
                        <Input id="coffee-name" placeholder="Coffee Name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                    </div>

                    <div>
                        <Label htmlFor="coffee-price">Price</Label>
                        <Input id="coffee-price" placeholder="Price" value={data.price} onChange={(e) => setData('price', e.target.value)} />
                    </div>

                    <div>
                        <Label htmlFor="coffee-description">Description</Label>
                        <Textarea
                            id="coffee-description"
                            placeholder="Description"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="img">Image</Label>
                        <Input 
                            id="img" 
                            type="file" 
                            accept="image/*" 
                            onChange={(e) => setData('img', e.target.files?.[0] || null)} 
                            disabled={!!data.img_url}
                        />
                        {coffeemenu.img && (
                            <div className="mt-2">
                                <p className="text-sm text-gray-600 mb-2">Current image:</p>
                                <div className="relative inline-block">
                                    <img 
                                        src={coffeemenu.img.startsWith('http') ? coffeemenu.img : `/storage/${coffeemenu.img}`}
                                        alt="Current coffee image"
                                        className="w-32 h-32 object-cover rounded-lg border border-gray-200"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.src = 'https://via.placeholder.com/128x128?text=No+Image';
                                        }}
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Upload a new image above to replace this one</p>
                            </div>
                        )}
                        {data.img_url && (
                            <p className="text-xs text-gray-500 mt-1">
                                File upload is disabled because URL is provided. Clear URL to enable file upload.
                            </p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="img_url">Image URL (or upload file above)</Label>
                        <Input
                            id="img_url"
                            type="url"
                            placeholder="https://example.com/image.jpg"
                            value={data.img_url}
                            onChange={(e) => setData('img_url', e.target.value)}
                            disabled={!!data.img}
                        />
                        {data.img && (
                            <p className="text-xs text-gray-500 mt-1">
                                URL input is disabled because file is selected. Clear file selection to enable URL input.
                            </p>
                        )}
                    </div>

                    <div>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving...' : 'Save Coffee'}
                        </Button>
                        <Link href={route('coffee-menu.index')}>
                            <Button type="button" variant="outline" className="ml-2">
                                Cancel
                            </Button>
                        </Link>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
