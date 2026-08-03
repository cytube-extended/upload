import { uploadFile, uploadUrl } from "catbox-node";
import { env } from "cloudflare:workers";

const userhash = env.CATBOX_USERHASH;

export const catboxUploadFile = async (file: File): Promise<string> => uploadFile(file, { userhash });

export const catboxUploadUrl = async (url: string): Promise<string> => uploadUrl(url, { userhash })
