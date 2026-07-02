import Image from "next/image";

interface UserAvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses: Record<NonNullable<UserAvatarProps["size"]>, string> = {
  sm: "h-8 w-8 text-[10px]",
  md: "h-10 w-10 text-xs",
  lg: "h-14 w-14 text-sm",
};

const sizePixels: Record<NonNullable<UserAvatarProps["size"]>, number> = {
  sm: 32,
  md: 40,
  lg: 56,
};

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

export const UserAvatar = ({ name, src, size = "md", className = "" }: UserAvatarProps) => {
  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={sizePixels[size]}
        height={sizePixels[size]}
        className={`${sizeClasses[size]} rounded-full object-cover ${className}`}
      />
    );
  }

  return (
    <span
      aria-label={name}
      className={`inline-flex items-center justify-center rounded-full bg-zinc-200 font-semibold text-zinc-700 ${sizeClasses[size]} ${className}`}
    >
      {getInitials(name)}
    </span>
  );
};