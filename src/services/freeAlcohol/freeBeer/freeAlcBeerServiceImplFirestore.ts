import { FieldValue } from "firebase-admin/firestore";
import { db } from "../../../config/firebase.ts";
import { FreeAlcoholBeer, FreeAlcoholBeerDto } from "../../../model/FreeAlcohol.ts";
import { FreeAlcBeerService } from "./freeAlcBeerService.ts";


export class FreeAlcBeerServiceImplFirestore implements FreeAlcBeerService {

    private collection = db.collection("free-alc-beer");

    async getAll(): Promise<FreeAlcoholBeer[]> {
        const snapshot = await this.collection.get();
    
        return snapshot.docs.map(
            (doc) => ({ id: doc.id, ...doc.data()} as FreeAlcoholBeer)
        )
    }

    async add(dto: FreeAlcoholBeerDto): Promise<FreeAlcoholBeer> {
        const docRef = await this.collection.add({
            ...dto,
            createdAt: FieldValue.serverTimestamp(),
        });
        
        return { id: docRef.id, ...dto};
    }

    async update(id: string, dto: FreeAlcoholBeerDto): Promise<FreeAlcoholBeer> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if(!doc.exists) throw new Error("Beer not found");

        await docRef.update({
            ...dto,
        
        });

        return {id, ...dto}; 
    }

    async remove(id: string): Promise<void> {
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