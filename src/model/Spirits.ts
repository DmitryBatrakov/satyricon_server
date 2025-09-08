export type SpiritsDto = {
    name: string,
    type: string,
    volume: number,
    price: number,
    isAvailable: boolean,
}

export type Spirits = {
    id: string,
    name: string,
    type: SpiritsTypes,
    volume: number,
    price: number,
    isAvailable: boolean,
}

export enum SpiritsTypes {
    WHISKEY = 'whiskey',
    VODKA = 'vodka',
    TEQUILA = 'tequila',
    LIQUEUR = 'liqueur',
    COGNAC = 'cognac',
}