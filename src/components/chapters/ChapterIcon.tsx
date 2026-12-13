import {
	BookOpen,
	Clock,
	Gauge,
	Hash,
	Percent,
	Scale,
	Sigma,
	TrendingUp,
	Triangle,
} from "lucide-react";
import type { ChapterIconName } from "../../data/chapters";

const ICON_MAP: Record<ChapterIconName, typeof Percent> = {
	Percent,
	TrendingUp,
	Scale,
	Hash,
	Clock,
	Gauge,
	Sigma,
	Triangle,
};

interface ChapterIconProps {
	name?: ChapterIconName;
	className?: string;
}

export default function ChapterIcon({
	name,
	className = "h-5 w-5",
}: ChapterIconProps) {
	const Icon = name ? ICON_MAP[name] : BookOpen;
	return <Icon className={className} aria-hidden="true" />;
}
