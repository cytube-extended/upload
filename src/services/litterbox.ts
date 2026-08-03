import { uploadFile } from "catbox-node/litterbox";

export const litterboxUploadFile = async (file: File): Promise<string> => uploadFile(file, { duration: "72h" });

export const litterboxUploadUrl = async (_url: string): Promise<string> => {
  throw new Error("litterbox url upload not supported");
}
