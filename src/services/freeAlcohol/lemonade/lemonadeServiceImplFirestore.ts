import { FieldValue } from "firebase-admin/firestore";
import { db } from "../../../config/firebase.ts";
import { CraftLemonade, CraftLemonadeDto } from "../../../model/FreeAlcohol.ts";
import { LemonadeService } from "./lemonadeService.ts";


export class LemonadeServiceImplFirestore implements LemonadeService {
    private collection = db.collection("lemonade");

    async getAllLemonade(): Promise<CraftLemonade[]> {
        const snapshot = await this.collection.get();
        
        return snapshot.docs.map(
                    (doc) => ({ id: doc.id, ...doc.data()} as CraftLemonade)
        )
    }

    async addLemonade(dto: CraftLemonadeDto): Promise<CraftLemonade> {
        const docRef = await this.collection.add({
            ...dto,
            createdAt: FieldValue.serverTimestamp(),
        });
        
        return { id: docRef.id, ...dto};
    }

    async updateLemonade(id: string, dto: CraftLemonadeDto): Promise<CraftLemonade> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if(!doc.exists) throw new Error("Lemonade not found");

        await docRef.update({
            ...dto,
        
        });

        return {id, ...dto};
    }

    async removeLemonade(id: string): Promise<void> {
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