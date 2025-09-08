import { FieldValue } from "firebase-admin/firestore";
import { db } from "../../../config/firebase.ts";
import { FreeAlcoholWine, FreeAlcoholWineDto } from "../../../model/FreeAlcohol.ts";
import { FreeAlcWineService } from "./freeAlcWineService.ts";


export class FreeAlcWineServiceImplFirestore implements FreeAlcWineService {
    private collection = db.collection("free_alc_wine");

    async getAll(): Promise<FreeAlcoholWine[]> {
        const snapshot = await this.collection.get();
        
        return snapshot.docs.map(
            (doc) => ({ id: doc.id, ...doc.data()} as FreeAlcoholWine)
        )
    }

    async add(dto: FreeAlcoholWineDto): Promise<FreeAlcoholWine> {
        const docRef = await this.collection.add({
            ...dto,
            createdAt: FieldValue.serverTimestamp(),
        })

        return { id: docRef.id, ...dto};
    }

    async update(id: string, dto: FreeAlcoholWineDto): Promise<FreeAlcoholWine> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if(!doc.exists) throw new Error("Wine not found");

        await docRef.update({
            ...dto,
        
        });

        return {id, ...dto};
    } 


    async remove(id: string): Promise<void> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            const err: any = new Error("Wie not found");
            err.status = 404;
            throw err;
        }

        await docRef.delete();
    }  
}