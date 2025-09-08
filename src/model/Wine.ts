export type WineDto = {
    name: string,
    type: string,
    glassPrice?: number,
    bottlePrice: number,
    glassVolume: number,
    bottleVolume: number,
    isAvailable: boolean,
}

export type Wine = {
    id: string,
    name: string,
    type: WineTypes,
    glassPrice?: number,
    bottlePrice: number,
    glassVolume: number,
    bottleVolume: number,
    isAvailable: boolean,
}

export enum WineTypes {
    RED = 'red',
    WHITE = 'white',
    ROSE = 'rose',
    SPARKLING = 'sparkling',
}