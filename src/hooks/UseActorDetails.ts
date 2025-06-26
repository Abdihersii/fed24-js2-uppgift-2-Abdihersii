import { useQuery } from '@tanstack/react-query';
import { getActorDetails } from '../services/Movieapi';
import type { Actor } from '../types/actor';

export function useActorDetails(actorId: number) {
  return useQuery<Actor>({
    queryKey: ['actorDetails', actorId],
    queryFn: () => getActorDetails(actorId),
    enabled: !!actorId,
  });
}