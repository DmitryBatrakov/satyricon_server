//==============COFFEE==================

export type CoffeeDto = {
    name: string,
    price: number,
}

export type Coffee = {
    id: string,
    name: string,
    price: number,
}


//==================TEA==================

export type TeaDto = {
    name: string,
    price: number,
}

export type Tea = {
    id: string,
    name: string,
    price: number,
}


//================CRAFT LEMONADE==================

export type CraftLemonadeDto = {
    name: string,
    price: number,
}

export type CraftLemonade = {
    id: string,
    name: string,
    price: number,
}

//================FREE ALCOHOL WINES==================

export type FreeAlcoholWineDto = {
    name: string,
    glassPrice?: number,
    bottlePrice: number,
    isAvailable: boolean,
}

export type FreeAlcoholWine = {
    id: string,
    name: string,
    glassPrice?: number,
    bottlePrice: number,
    isAvailable: boolean,
}
 

//================FREE ALCOHOL BEERS==================

export type FreeAlcoholBeerDto = {
    name: string,
    type: string,
    volume: number,
    price: number,
    isAvailable: boolean,
}

export type FreeAlcoholBeer = {
    id: string,
    name: string,
    type: string,
    volume: number,
    price: number,
    isAvailable: boolean,
}