import { initials } from "@/lib/utils";
import Image from "next/image";

interface AvatarProps {
  firstName: string;
  lastName?: string | null;
  photo?: string | null;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-16 w-16 text-lg",
};

export default function Avatar({ firstName, lastName, photo, size = "md" }: AvatarProps) {
  const cls = `${sizes[size]} rounded-full flex items-center justify-center font-semibold text-white bg-blue-500 overflow-hidden flex-shrink-0`;

  if (photo) {
    return (
      <div className={cls}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt={`${firstName} avatar`} className="h-full w-full object-cover" />
      </div>
    );
  }

  return (
    <div className={cls}>
      {initials(firstName, lastName)}
    </div>
  );
}
