import { useQuery } from '@tanstack/react-query';
import { getActorCredits } from '../services/Movieapi';
import type { ActorCredit } from '../types/actor';

export function useActorCredits(actorId: number) {
  return useQuery<ActorCredit[]>({
    queryKey: ['actorCredits', actorId],
    queryFn: async () => {
      const data = await getActorCredits(actorId);
      return data.cast; 
    },
    enabled: !!actorId,
  });
}