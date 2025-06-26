export type Actor = {
    character:string;
    popularity: number;
    id: number;
    name: string;
    birthday: string;
    biography: string;
    place_of_birth: string;
    profile_path: string;
  };

  export type ActorCredit = {
    id: number;
    media_type: 'movie';
    title?: string;
    name?: string;
    character?: string;
    poster_path: string | null;
  };