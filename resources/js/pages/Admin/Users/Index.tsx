import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type User } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { updateBalance, addBalance, store, update, destroy } from '@/routes/admin/users';
import { Plus, Pencil, Trash, Wallet } from 'lucide-react';

interface Props {
    users: User[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Management',
        href: '/admin/users',
    },
];

export default function Index({ users }: Props) {
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false);

    const editForm = useForm({
        balance: 0,
    });

    const addForm = useForm({
        amount: 0,
    });

    const createForm = useForm({
        name: '',
        email: '',
        password: '',
        balance: 0,
    });

    const editUserForm = useForm({
        name: '',
        email: '',
        password: '',
    });

    const openEditModal = (user: User) => {
        setSelectedUser(user);
        editForm.setData('balance', user.balance);
        setIsEditModalOpen(true);
    };

    const openAddModal = (user: User) => {
        setSelectedUser(user);
        addForm.setData('amount', 0);
        setIsAddModalOpen(true);
    };

    const openEditUserModal = (user: User) => {
        setSelectedUser(user);
        editUserForm.setData({
            name: user.name,
            email: user.email,
            password: '',
        });
        setIsEditUserModalOpen(true);
    };

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedUser) return;

        editForm.patch(updateBalance(selectedUser.id).url, {
            onSuccess: () => setIsEditModalOpen(false),
        });
    };

    const handleAddSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedUser) return;

        addForm.post(addBalance(selectedUser.id).url, {
            onSuccess: () => setIsAddModalOpen(false),
        });
    };

    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post(store().url, {
            onSuccess: () => {
                setIsCreateModalOpen(false);
                createForm.reset();
            },
        });
    };

    const handleEditUserSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedUser) return;

        editUserForm.patch(update(selectedUser.id).url, {
            onSuccess: () => setIsEditUserModalOpen(false),
        });
    };

    const handleDeleteUser = (user: User) => {
        if (confirm(`Are you sure you want to delete ${user.name}?`)) {
            const { delete: destroyMethod } = useForm();
            // Note: useForm hook cannot be used inside a function like this.
            // I'll use the router directly or a separate form.
        }
    };

    // Better way for delete:
    const deleteForm = useForm();
    const performDelete = (user: User) => {
        if (confirm(`Are you sure you want to delete ${user.name}?`)) {
            deleteForm.delete(destroy(user.id).url);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User Management" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">User Management</h1>
                    <Button onClick={() => setIsCreateModalOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" /> Create User
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Users</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {users.length === 0 ? (
                            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-md border border-dashed p-8 text-center animate-in fade-in-50">
                                <div className="mx-auto flex max-w-[420px] flex-col items-center justify-center text-center">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                                        <Plus className="h-10 w-10 text-muted-foreground" />
                                    </div>
                                    <h3 className="mt-4 text-lg font-semibold">No users found</h3>
                                    <p className="mb-4 mt-2 text-sm text-muted-foreground">
                                        There are no users in the system yet. Create your first user to get started.
                                    </p>
                                    <Button onClick={() => setIsCreateModalOpen(true)}>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Create User
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="relative w-full overflow-auto">
                                <table className="w-full caption-bottom text-sm">
                                    <thead className="[&_tr]:border-b">
                                        <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Email</th>
                                            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Balance</th>
                                            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="[&_tr:last-child]:border-0">
                                        {users.map((user) => (
                                            <tr key={user.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                                <td className="p-4 align-middle">{user.name}</td>
                                                <td className="p-4 align-middle">{user.email}</td>
                                                <td className="p-4 align-middle">Rp {user.balance.toLocaleString('id-ID', { minimumFractionDigits: 0 })}</td>
                                                <td className="p-4 align-middle space-x-2">
                                                    <Button variant="outline" size="sm" onClick={() => openEditUserModal(user)}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="outline" size="sm" onClick={() => openEditModal(user)}>
                                                        <Wallet className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="outline" size="sm" onClick={() => openAddModal(user)}>
                                                        + Rp
                                                    </Button>
                                                    <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => performDelete(user)}>
                                                        <Trash className="h-4 w-4" />
                                                    </Button>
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

            {/* Create User Modal */}
            <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Create New User</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleCreateSubmit}>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="create-name">Name</Label>
                                <Input id="create-name" value={createForm.data.name} onChange={e => createForm.setData('name', e.target.value)} required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="create-email">Email</Label>
                                <Input id="create-email" type="email" value={createForm.data.email} onChange={e => createForm.setData('email', e.target.value)} required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="create-password">Password</Label>
                                <Input id="create-password" type="password" value={createForm.data.password} onChange={e => createForm.setData('password', e.target.value)} required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="create-balance">Initial Balance (Rp)</Label>
                                <Input id="create-balance" type="number" step="1" value={createForm.data.balance} onChange={e => createForm.setData('balance', parseFloat(e.target.value))} required />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit" disabled={createForm.processing}>Create User</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Edit User Modal */}
            <Dialog open={isEditUserModalOpen} onOpenChange={setIsEditUserModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit User: {selectedUser?.name}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleEditUserSubmit}>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="edit-name">Name</Label>
                                <Input id="edit-name" value={editUserForm.data.name} onChange={e => editUserForm.setData('name', e.target.value)} required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-email">Email</Label>
                                <Input id="edit-email" type="email" value={editUserForm.data.email} onChange={e => editUserForm.setData('email', e.target.value)} required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-password">Password (leave blank to keep current)</Label>
                                <Input id="edit-password" type="password" value={editUserForm.data.password} onChange={e => editUserForm.setData('password', e.target.value)} />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit" disabled={editUserForm.processing}>Update User</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Edit Balance Modal */}
            <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Set Balance for {selectedUser?.name}</DialogTitle>
                        <DialogDescription>
                            Enter the new balance for this user in Rupiah.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleEditSubmit}>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="balance">Balance (Rp)</Label>
                                <Input
                                    id="balance"
                                    type="number"
                                    step="1"
                                    value={editForm.data.balance}
                                    onChange={(e) => editForm.setData('balance', parseFloat(e.target.value))}
                                    required
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit" disabled={editForm.processing}>Save Changes</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Add Balance Modal */}
            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Balance to {selectedUser?.name}</DialogTitle>
                        <DialogDescription>
                            Enter the amount to add to this user's balance in Rupiah.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddSubmit}>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="amount">Amount (Rp)</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    step="1"
                                    value={addForm.data.amount}
                                    onChange={(e) => addForm.setData('amount', parseFloat(e.target.value))}
                                    required
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit" disabled={addForm.processing}>Add Balance</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
