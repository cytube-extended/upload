import { imgbbUpload } from "sdk-imagebb";
import { env } from "cloudflare:workers";

const imgbbApiKey = env.IMGBB_API_KEY;

export const imgbbFileUpload = async (file: File): Promise<string> => {
  const response = await imgbbUpload({
    key: imgbbApiKey,
    image: file,
  });

  const { data } = response;
  const { url } = data;

  const result = url;

  return result;
};

export const imgbbUploadUrl = async (_url: string): Promise<string> => {
  throw new Error("imgbb url upload not implemented");
};
