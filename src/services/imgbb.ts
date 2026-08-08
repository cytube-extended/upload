import { uploadFile } from "imgbb-node";
import { env } from "cloudflare:workers";

const imgbbApiKey = env.IMGBB_API_KEY;

export const imgbbUploadFile = async (file: File): Promise<string> => {
  const { data: { url: result } } = await uploadFile(file, { key: imgbbApiKey });

  return result;
};

export const imgbbUploadUrl = async (_url: string): Promise<string> => {
  throw new Error("imgbb url upload not implemented");
};
