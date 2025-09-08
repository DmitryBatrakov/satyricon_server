import { FieldValue } from "firebase-admin/firestore";
import { db } from "../../config/firebase.ts";
import { Beer, BeerDto } from "../../model/Beer.ts";
import { BeerService } from "./beerService.ts";


export class BeerServiceImplFirestore implements BeerService {
    private collection = db.collection("beers")
    
    async getAll(): Promise<Beer[]> {
        const snapshot = await this.collection.get();

        return snapshot.docs.map(
            (doc) => ({ id: doc.id, ...doc.data()} as Beer)
        )
    }

    async getByType(type: string): Promise<Beer[]> {
        const t = type.trim().toLowerCase();
        const snapshot = await this.collection.where("type", "==", t).get()

        return snapshot.docs.map((doc) => ({id: doc.id, ...doc.data()} as Beer));
    }

    async addBeer(dto: BeerDto): Promise<Beer> {

        const docRef = await this.collection.add({
            ...dto,
            createdAt: FieldValue.serverTimestamp(),
        });

        return { id: docRef.id, ...dto};
}

    async updateBeer(id: string, dto:BeerDto): Promise<Beer> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if(!doc.exists) throw new Error("Beer not found");

        await docRef.update({
            ...dto,
        
        });

        return {id, ...dto};
    }

    async removeBeer(id: string): Promise<void> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            const err: any = new Error("Beer not found");
            err.status = 404;
            throw err;
        }

        await docRef.delete();
        
    }    
}