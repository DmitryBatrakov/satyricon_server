import { db } from "../../../config/firebase.ts";
import { Tea, TeaDto } from "../../../model/FreeAlcohol.ts";
import { TeaService } from "./teaService.ts";
import { FieldValue } from "firebase-admin/firestore";


export class TeaServiceImplFirestore implements TeaService {
    private collection = db.collection("tea");

    async getAllTea(): Promise<Tea[]> {
        const snapshot = await this.collection.get();

        return snapshot.docs.map(
            (doc) => ({id: doc.id, ...doc.data()} as Tea)
        )
    }

    async addTea(dto: TeaDto): Promise<Tea> {
        const docRef = await this.collection.add({
            ...dto,
            createdAt: FieldValue.serverTimestamp(),
        });

        return {id: docRef.id, ...dto}
    }

    async updateTea(id: string, dto: TeaDto): Promise<Tea> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get()

        if(!doc.exists) throw new Error("Tea not found");

        await docRef.update({
            ...dto,
        })

        return {id, ...dto}
    }

    async removeTea(id: string): Promise<void> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            const err: any = new Error("Tea not found");
            err.status = 404;
            throw err;
        }

        await docRef.delete();
    }
}