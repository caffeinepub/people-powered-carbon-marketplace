import { useCountUpOnView } from '../../hooks/useCountUpOnView';

interface StatProps {
    end: number;
    suffix: string;
    label: string;
}

function StatTile({ end, suffix, label }: StatProps) {
    const { ref, count } = useCountUpOnView(end);

    return (
        <div ref={ref} className="text-center">
            <div className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-2">
                {count.toLocaleString()}
                {suffix}
            </div>
            <div className="text-sm sm:text-base text-muted-foreground font-medium">
                {label}
            </div>
        </div>
    );
}

export default function ImpactStatsStrip() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 py-12">
            <StatTile end={250} suffix="M+" label="Households in India" />
            <StatTile end={60} suffix="M+" label="MSMEs Ready" />
            <StatTile end={250} suffix="B+" label="Market by 2030" />
        </div>
    );
}
