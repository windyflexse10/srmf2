export type Client = {
    id: string;
    name: string;
    company: string;
    email: string;
    assetCount: number;
    createdAt?: string;
};

export type NewClientValues = Omit<Client, 'id' | 'assetCount' | 'createdAt'>;
