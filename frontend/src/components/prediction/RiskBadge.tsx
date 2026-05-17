interface RiskBadgeProps {
    riskLevel?: string;
}

const RiskBadge = ({ riskLevel }: RiskBadgeProps) => {

    const safeRisk = riskLevel || "LOW";

    const riskStyles: Record<string, string> = {
        LOW: "bg-green-100 text-green-800",
        MEDIUM: "bg-yellow-100 text-yellow-800",
        HIGH: "bg-red-100 text-red-800"
    };

    const style =
        riskStyles[safeRisk] ||
        "bg-gray-100 text-gray-800";

    return (
        <span
            className={`px-3 py-1 rounded-full text-sm font-medium rounded ${style}`}
        >
            {safeRisk} RISK
        </span>
    );
};

export default RiskBadge;