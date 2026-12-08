// Icon nét (cùng bộ Lucide) cho trang công khai.
import { MessageCircle, Phone, Play, Star } from "lucide-react";

type IconProps = { className?: string };

export const PhoneIcon = ({ className }: IconProps) => <Phone aria-hidden="true" className={className} strokeWidth={2.2} />;
export const ChatIcon = ({ className }: IconProps) => <MessageCircle aria-hidden="true" className={className} strokeWidth={2} />;
export const PlayIcon = ({ className }: IconProps) => <Play aria-hidden="true" className={className} strokeWidth={2} fill="currentColor" />;
export const StarIcon = ({ className }: IconProps) => <Star aria-hidden="true" className={className} strokeWidth={0} fill="currentColor" />;
