import { Badge } from "@/components/ui/Badge";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { Host, Room } from "@/types";

interface HostInfoProps {
  host: Host;
  room: Room;
}

export const HostInfo = ({ host, room }: HostInfoProps) => {
  return (
    <section className="space-y-4 rounded-2xl border border-zinc-200 p-5">
      <div className="flex items-center gap-3">
        <UserAvatar name={host.name} src={host.avatarUrl} size="lg" />
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">Hosted by {host.name}</h2>
          <p className="text-sm text-zinc-600">
            Hosting since {host.hostingSince} | {host.responseRate}% response rate
          </p>
        </div>
      </div>

      <ul className="flex flex-wrap gap-2 text-sm text-zinc-600">
        <li><Badge label={`${room.guests} guests`} /></li>
        <li><Badge label={`${room.bedrooms} bedrooms`} /></li>
        <li><Badge label={`${room.beds} beds`} /></li>
        <li><Badge label={`${room.baths} baths`} /></li>
        {host.isSuperhost ? <li><Badge label="Superhost" tone="warning" /></li> : null}
      </ul>
    </section>
  );
};