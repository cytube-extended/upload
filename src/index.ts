import { env } from "cloudflare:workers";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { bodyLimit } from "hono/body-limit";
import { fetchFile } from "./utils";
import {
  registerService,
  getFileUploadService,
  getUrlUploadService,
} from "./registry";
import { catboxUploadFile, catboxUploadUrl } from "./services/catbox";
import { litterboxUploadFile, litterboxUploadUrl } from "./services/litterbox";
import { imgbbUploadFile, imgbbUploadUrl } from "./services/imgbb";

const RUNTIME_MEMORY_LIMIT = 128 * 1024 * 1024; // 128 MB (Cloudflare Memory limit)
const DEFAULT_FILE_UPLOAD_SERVICE = "catbox";
const DEFAULT_URL_UPLOAD_SERVICE = "catbox";

type UploadServiceBody = {
  service: string;
};

type BlobUploadBody = UploadServiceBody & {
  file: File;
};

type UrlUploadBody = UploadServiceBody & {
  url: string;
};

const app = new Hono();

app.use(
  "*",
  cors({
    origin: [env.ALLOWED_ORIGIN],
    allowMethods: ["POST"],
    allowHeaders: ["Content-Type"],
  }),
);

app.post("/blob", bodyLimit({ maxSize: RUNTIME_MEMORY_LIMIT }), async (c) => {
  const { file, service = DEFAULT_FILE_UPLOAD_SERVICE } =
    await c.req.parseBody<Partial<BlobUploadBody>>();

  if (!file) {
    console.error("no file");
    return c.text("no file", 400);
  }

  if (!(file instanceof File)) {
    console.error("not a file");
    return c.text("not a file", 400);
  }

  const fileUploadService = getFileUploadService(service);

  try {
    const result = await fileUploadService(file);

    return c.text(result, 200);
  } catch (error) {
    const err = error as Error;
    const msg = err.message ?? `failed to upload file to ${service}`;

    console.error(error);

    return c.text(msg, 500);
  }
});

app.post("/url", bodyLimit({ maxSize: RUNTIME_MEMORY_LIMIT }), async (c) => {
  const { url, service = DEFAULT_URL_UPLOAD_SERVICE } =
    await c.req.parseBody<Partial<UrlUploadBody>>();

  if (!url) {
    console.error("no url");
    return c.text("no url", 400);
  }

  const urlUploadService = getUrlUploadService(service);

  try {
    const result = await urlUploadService(url);

    return c.text(result, 200);
  } catch (urlErr) {
    const urlError = urlErr as Error;
    const urlErrorMsg =
      urlError.message ?? `failed to upload url to ${service}`;

    try {
      // Use file upload of the same service as a fallback
      const file = await fetchFile(url);
      const fileUploadService = getFileUploadService(service);

      const result = await fileUploadService(file);

      return c.text(result, 200);
    } catch (fileErr) {
      console.error(urlErr);
      console.error(fileErr);

      const fileError = fileErr as Error;
      const fileErrorMsg = fileError.message ?? "fallback file upload failed";
      const errorMsg = `${urlErrorMsg} ${fileErrorMsg}`;

      return c.text(errorMsg, 500);
    }
  }
});

const initRegistry = () => {
  registerService("catbox", catboxUploadFile, catboxUploadUrl);
  registerService("litterbox", litterboxUploadFile, litterboxUploadUrl);
  registerService("imgbb", imgbbUploadFile, imgbbUploadUrl);
};

initRegistry();

export default app;
