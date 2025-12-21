import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

interface Stats {
    cpu_percentage: number;
    memory_usage: number;
    memory_limit: number;
    memory_percentage: number;
    online: boolean;
}

export default function InstanceStats({ instanceId }: { instanceId: number }) {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            const response = await fetch(`/instances/${instanceId}/stats`);
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
        const interval = setInterval(fetchStats, 10000); // Refresh every 10s
        return () => clearInterval(interval);
    }, [instanceId]);

    if (loading && !stats) {
        return <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />;
    }

    if (!stats || !stats.online) {
        return <span className="text-xs text-muted-foreground italic">Offline</span>;
    }

    return (
        <div className="flex flex-col gap-1 min-w-[120px]">
            <div className="flex justify-between text-[10px] uppercase font-bold text-muted-foreground">
                <span>CPU</span>
                <span>{stats.cpu_percentage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-1.5">
                <div 
                    className="bg-primary h-1.5 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(stats.cpu_percentage, 100)}%` }}
                ></div>
            </div>
            <div className="flex justify-between text-[10px] uppercase font-bold text-muted-foreground mt-1">
                <span>RAM</span>
                <span>{stats.memory_percentage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-1.5">
                <div 
                    className="bg-primary h-1.5 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(stats.memory_percentage, 100)}%` }}
                ></div>
            </div>
        </div>
    );
}
