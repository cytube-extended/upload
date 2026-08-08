import { uploadFile, uploadUrl } from "imgbb-node";
import { env } from "cloudflare:workers";

const imgbbApiKey = env.IMGBB_API_KEY;

export const imgbbUploadFile = async (file: File): Promise<string> => {
  const { data: { url: result } } = await uploadFile(file, { key: imgbbApiKey });

  return result;
};

export const imgbbUploadUrl = async (url: string): Promise<string> => {
  const { data: { url: result } } = await uploadUrl(url, { key: imgbbApiKey });

  return result;
};
