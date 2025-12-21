import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import * as instancesRoute from '@/routes/instances';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm, router } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { ExternalLink, Loader2, MessageCircle, Play, Plus, RotateCcw, Square, Trash2 } from 'lucide-react';
import InstanceStats from '@/components/instance-stats';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useState } from 'react';

interface Instance {
    id: number;
    name: string;
    plan: string;
    cpu: number;
    memory: number;
    storage: number;
    status: string;
    url: string;
    created_at: string;
}

interface DashboardProps {
    balance: number;
    instances: Instance[];
    adminWhatsapp: string;
}

const PLANS = [
    { id: 'lite', name: 'Lite', cpu: 0.5, memory: 512, storage: 10, price: 50000 },
    { id: 'standard', name: 'Standard', cpu: 1.0, memory: 1024, storage: 20, price: 100000 },
    { id: 'pro', name: 'Pro', cpu: 2.0, memory: 2048, storage: 40, price: 200000 },
];

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ balance, instances, adminWhatsapp }: DashboardProps) {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [processingAction, setProcessingAction] = useState<{ id: number; type: string } | null>(null);
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        plan: 'lite',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(instancesRoute.store().url, {
            onSuccess: () => {
                setIsAddModalOpen(false);
                reset();
            },
        });
    };

    const handleStop = (id: number) => {
        setProcessingAction({ id, type: 'stop' });
        router.post(instancesRoute.stop(id).url, {}, {
            onFinish: () => setProcessingAction(null),
        });
    };

    const handleStart = (id: number) => {
        setProcessingAction({ id, type: 'start' });
        router.post(instancesRoute.start(id).url, {}, {
            onFinish: () => setProcessingAction(null),
        });
    };

    const handleRestart = (id: number) => {
        setProcessingAction({ id, type: 'restart' });
        router.post(instancesRoute.restart(id).url, {}, {
            onFinish: () => setProcessingAction(null),
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this instance?')) {
            router.delete(instancesRoute.destroy(id).url);
        }
    };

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
                            <div className="text-2xl font-bold">Rp {balance.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</div>
                            <div className="mt-1 flex items-center justify-between">
                                <p className="text-xs text-muted-foreground">Available for new instances</p>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
                                            Top Up
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Top Up Balance</DialogTitle>
                                            <DialogDescription>
                                                To add balance to your account, please contact our administrator via WhatsApp.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="flex flex-col items-center justify-center gap-4 py-4">
                                            <p className="text-center text-sm">
                                                Please send a message to: <br />
                                                <span className="font-bold text-lg">+{adminWhatsapp}</span>
                                            </p>
                                        </div>
                                        <DialogFooter>
                                            <Button asChild className="w-full">
                                                <a href={`https://wa.me/${adminWhatsapp}`} target="_blank" rel="noopener noreferrer">
                                                    Chat via WhatsApp
                                                </a>
                                            </Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </div>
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
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>n8n Instances</CardTitle>
                        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                            <DialogTrigger asChild>
                                <Button size="sm">
                                    <Plus className="mr-2 h-4 w-4" />
                                    Add Instance
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <form onSubmit={submit}>
                                    <DialogHeader>
                                        <DialogTitle>Add n8n Instance</DialogTitle>
                                        <DialogDescription>
                                            Create a new n8n instance. This will be provisioned automatically.
                                            <br />
                                            <span className="font-semibold text-primary">
                                                Cost: Rp {PLANS.find(p => p.id === data.plan)?.price.toLocaleString('id-ID')} / month
                                            </span>
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        {(errors as any).error && (
                                            <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                                                {(errors as any).error}
                                            </div>
                                        )}
                                        <div className="grid gap-2">
                                            <Label htmlFor="name">Instance Name</Label>
                                            <Input
                                                id="name"
                                                placeholder="e.g. Production Workflow"
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
                                                required
                                            />
                                            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="plan">Select Plan</Label>
                                            <Select value={data.plan} onValueChange={(value) => setData('plan', value)}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a plan" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {PLANS.map((plan) => (
                                                        <SelectItem key={plan.id} value={plan.id}>
                                                            {plan.name} ({plan.cpu} CPU, {plan.memory}MB RAM, {plan.storage}GB SSD) - Rp {plan.price.toLocaleString('id-ID')}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {errors.plan && <p className="text-sm text-destructive">{errors.plan}</p>}
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>
                                            Cancel
                                        </Button>
                                        <Button type="submit" disabled={processing}>
                                            {processing ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    Creating...
                                                </>
                                            ) : (
                                                'Create Instance'
                                            )}
                                        </Button>
                                    </DialogFooter>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </CardHeader>
                    <CardContent>
                        {instances.length === 0 ? (
                            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-md border border-dashed p-8 text-center animate-in fade-in-50">
                                <div className="mx-auto flex max-w-[420px] flex-col items-center justify-center text-center">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                                        <Plus className="h-10 w-10 text-muted-foreground" />
                                    </div>
                                    <h3 className="mt-4 text-lg font-semibold">No instances found</h3>
                                    <p className="mb-4 mt-2 text-sm text-muted-foreground">
                                        You haven't created any n8n instances yet. Create your first instance to get started.
                                    </p>
                                    <Button onClick={() => setIsAddModalOpen(true)}>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Add Instance
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="relative w-full overflow-auto">
                                <table className="w-full caption-bottom text-sm">
                                    <thead className="[&_tr]:border-b">
                                        <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Plan & Specs</th>
                                            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Usage</th>
                                            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Created At</th>
                                            <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="[&_tr:last-child]:border-0">
                                        {instances.map((instance) => (
                                            <tr key={instance.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                                <td className="p-4 align-middle font-medium">{instance.name}</td>
                                                <td className="p-4 align-middle">
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold capitalize">{instance.plan || 'Lite'}</span>
                                                        <span className="text-xs text-muted-foreground">
                                                            {instance.cpu || 0.5} CPU / {instance.memory || 512}MB / {instance.storage || 10}GB
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="p-4 align-middle">
                                                    <Badge variant={instance.status === 'running' ? 'default' : 'secondary'}>
                                                        {instance.status}
                                                    </Badge>
                                                </td>
                                                <td className="p-4 align-middle">
                                                    <InstanceStats instanceId={instance.id} />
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
                                                            <>
                                                                <Button
                                                                    variant="outline"
                                                                    size="sm"
                                                                    onClick={() => handleRestart(instance.id)}
                                                                    disabled={processingAction?.id === instance.id}
                                                                >
                                                                    {processingAction?.id === instance.id && processingAction?.type === 'restart' ? (
                                                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                                    ) : (
                                                                        <RotateCcw className="mr-2 h-4 w-4" />
                                                                    )}
                                                                    Restart
                                                                </Button>
                                                                <Button
                                                                    variant="outline"
                                                                    size="sm"
                                                                    onClick={() => handleStop(instance.id)}
                                                                    disabled={processingAction?.id === instance.id}
                                                                >
                                                                    {processingAction?.id === instance.id && processingAction?.type === 'stop' ? (
                                                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                                    ) : (
                                                                        <Square className="mr-2 h-4 w-4" />
                                                                    )}
                                                                    Stop
                                                                </Button>
                                                            </>
                                                        ) : (
                                                            <Button
                                                                variant="default"
                                                                size="sm"
                                                                onClick={() => handleStart(instance.id)}
                                                                disabled={processingAction?.id === instance.id}
                                                            >
                                                                {processingAction?.id === instance.id && processingAction?.type === 'start' ? (
                                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                                ) : (
                                                                    <Play className="mr-2 h-4 w-4" />
                                                                )}
                                                                Start
                                                            </Button>
                                                        )}
                                                        <Button variant="destructive" size="sm" onClick={() => handleDelete(instance.id)}>
                                                            <Trash2 className="mr-2 h-4 w-4" />
                                                            Delete
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
