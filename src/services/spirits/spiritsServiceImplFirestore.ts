import { db } from "../../config/firebase.ts";
import { Spirits, SpiritsTypes, SpiritsDto } from "../../model/Spirits.ts";
import { SpiritsService } from "./spiritsService.ts";
import { FieldValue } from "firebase-admin/firestore";


export class SpiritsServiceImplFirestore implements SpiritsService {
    private collection = db.collection("spirits")

    async getAll(): Promise<Spirits[]> {
        const snapshot =  await this.collection.get()

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Spirits));
    }

    async getByType(type: SpiritsTypes): Promise<Spirits[]> {
        const snapshot = await this.collection.where("type", "==", type).get();

        return snapshot.docs.map((doc) => ({id: doc.id, ...doc.data() } as Spirits));
    }

    async addSpirits(dto: SpiritsDto): Promise<Spirits> {
        const docRef = await this.collection.add({
            ...dto,
            createdAt: FieldValue.serverTimestamp(),
        });

        return {
            id: docRef.id,
            ...dto,
            type: dto.type as SpiritsTypes,
        };
    }

    async updateSpirits(id: string, dto: SpiritsDto): Promise<Spirits> {
        const docRef =  this.collection.doc(id);
        const doc = await docRef.get();

        if(!doc.exists) throw new Error("Spirits not found")

        await docRef.update(dto)

        return { id, ...dto, type: dto.type as SpiritsTypes}
    }

    async removeSpirits(id: string): Promise<void> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            const err: any = new Error("Spirits not found");
            err.status = 404;
            throw err;
        }

        await docRef.delete();
    }

}