import { WineService } from "./wineService.ts";
import { Wine, WineDto, WineTypes } from "../../model/Wine.ts";
import { db } from "../../config/firebase.ts";
import { create } from "domain";
import { FieldValue } from "firebase-admin/firestore";

export class WineServiceImplFirestore implements WineService {
  private collection = db.collection("wines");

  async getAll(): Promise<Wine[]> {
    const snapshot = await this.collection.get();

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Wine));
  }

  async getByType(type: WineTypes): Promise<Wine[]> {
    const snapshot = await this.collection.where("type", "==", type).get();

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Wine));
  }

  async addWine(dto: WineDto): Promise<Wine> {
    const docRef = await this.collection.add({
      ...dto,
      createdAt: FieldValue.serverTimestamp(),
    });

  
    return {
      id: docRef.id,
      ...dto,
      type: dto.type as WineTypes, 
    };
  }

  async updateWine(id: string, dto: WineDto): Promise<Wine> {
    const docRef = this.collection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) throw new Error("Wine not found");

    await docRef.update(dto);

    return { id, ...dto, type: dto.type as WineTypes };
  }

  async removeWine(id: string): Promise<void> {
    const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            const err: any = new Error("Wine not found");
            err.status = 404;
            throw err;
        }

        await docRef.delete();
  }
}
