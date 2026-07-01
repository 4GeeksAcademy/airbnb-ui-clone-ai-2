import Image from "next/image";
import { Host, Room } from "@/types";

interface HostInfoProps {
  host: Host;
  room: Room;
}

export const HostInfo = ({ host, room }: HostInfoProps) => {
  return (
    <section className="space-y-4 rounded-2xl border border-zinc-200 p-5">
      <div className="flex items-center gap-3">
        <Image
          src={host.avatarUrl}
          alt={`Host ${host.name}`}
          width={56}
          height={56}
          className="h-14 w-14 rounded-full object-cover"
        />
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">Hosted by {host.name}</h2>
          <p className="text-sm text-zinc-600">
            Hosting since {host.hostingSince} | {host.responseRate}% response rate
          </p>
        </div>
      </div>

      <ul className="flex flex-wrap gap-2 text-sm text-zinc-600">
        <li className="rounded-full bg-zinc-100 px-3 py-1">{room.guests} guests</li>
        <li className="rounded-full bg-zinc-100 px-3 py-1">{room.bedrooms} bedrooms</li>
        <li className="rounded-full bg-zinc-100 px-3 py-1">{room.beds} beds</li>
        <li className="rounded-full bg-zinc-100 px-3 py-1">{room.baths} baths</li>
        {host.isSuperhost ? <li className="rounded-full bg-amber-100 px-3 py-1">Superhost</li> : null}
      </ul>
    </section>
  );
};