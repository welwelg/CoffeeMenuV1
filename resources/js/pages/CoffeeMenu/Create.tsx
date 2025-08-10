import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { CircleAlert } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Add New Coffee',
        href: '/coffee-menu/create',
    },
];

type CoffeeFormData = {
    name: string;
    price: string;
    description: string;
    img: File | null;
    img_url: string;
};

export default function Index() {
    const { data, setData, post, errors } = useForm<CoffeeFormData>({
        name: '',
        price: '',
        description: '',
        img: null,
        img_url: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('coffee-menu.store'));
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Add Coffee" />
            <div className="w-8/12 p-4">
                <form onSubmit={handleSubmit} className="space-y-4">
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
                        <Label htmlFor="coffee-name"> Coffee Name</Label>
                        <Input placeholder="Coffee Name" value={data.name} onChange={(e) => setData('name', e.target.value)}></Input>
                    </div>

                    <div>
                        <Label htmlFor="coffee-price">Price</Label>
                        <Input placeholder="Price" value={data.price} onChange={(e) => setData('price', e.target.value)}></Input>
                    </div>

                    <div>
                        <Label htmlFor="coffee-description">Description</Label>
                        <Textarea placeholder="Description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                    </div>

                    <div>
                        <Label htmlFor="img">Image</Label>
                        <Input
                            id="img"
                            type="file"
                            accept="image/*"
                            onChange={(e) => setData('img', e.target.files && e.target.files[0] ? e.target.files[0] : null)}
                            disabled={!!data.img_url}
                        />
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
                        <Button type="submit">Add Coffee</Button>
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
