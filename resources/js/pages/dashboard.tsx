import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Play, Square } from 'lucide-react';

interface Instance {
    id: number;
    name: string;
    status: 'running' | 'stopped';
    url: string;
    created_at: string;
}

interface DashboardProps {
    balance: number;
    instances: Instance[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ balance, instances }: DashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                            <p className="text-xs text-muted-foreground">Available for new instances</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Instances</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{instances.filter(i => i.status === 'running').length}</div>
                            <p className="text-xs text-muted-foreground">Currently running</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Instances</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{instances.length}</div>
                            <p className="text-xs text-muted-foreground">Managed n8n instances</p>
                        </CardContent>
                    </Card>
                </div>
                
                <Card className="flex-1">
                    <CardHeader>
                        <CardTitle>n8n Instances</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm">
                                <thead className="[&_tr]:border-b">
                                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Created At</th>
                                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {instances.map((instance) => (
                                        <tr key={instance.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <td className="p-4 align-middle font-medium">{instance.name}</td>
                                            <td className="p-4 align-middle">
                                                <Badge variant={instance.status === 'running' ? 'default' : 'secondary'}>
                                                    {instance.status}
                                                </Badge>
                                            </td>
                                            <td className="p-4 align-middle">{new Date(instance.created_at).toLocaleDateString()}</td>
                                            <td className="p-4 align-middle text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="outline" size="sm" asChild>
                                                        <a href={instance.url} target="_blank" rel="noopener noreferrer">
                                                            <ExternalLink className="mr-2 h-4 w-4" />
                                                            Open
                                                        </a>
                                                    </Button>
                                                    {instance.status === 'running' ? (
                                                        <Button variant="destructive" size="sm">
                                                            <Square className="mr-2 h-4 w-4" />
                                                            Stop
                                                        </Button>
                                                    ) : (
                                                        <Button variant="default" size="sm">
                                                            <Play className="mr-2 h-4 w-4" />
                                                            Start
                                                        </Button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
