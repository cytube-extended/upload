type FileUploadService = (file: File) => Promise<string>;
type UrlUploadService = (url: string) => Promise<string>;

const fileUploadRegistry = new Map<string, FileUploadService>();
const urlUploadRegistry = new Map<string, UrlUploadService>();

export const registerFileUploadService = (
  name: string,
  svc: FileUploadService,
) => {
  if (!fileUploadRegistry.has(name)) {
    fileUploadRegistry.set(name, svc);
  }
};
export const registerUrlUploadService = (
  name: string,
  svc: UrlUploadService,
) => {
  if (!urlUploadRegistry.has(name)) {
    urlUploadRegistry.set(name, svc);
  }
};

export const registerService = (
  name: string,
  fileService: FileUploadService,
  urlService: UrlUploadService,
) => {
  registerFileUploadService(name, fileService);
  registerUrlUploadService(name, urlService);
};

export const getFileUploadService = (svcName: string): FileUploadService => {
  const svc = fileUploadRegistry.get(svcName);
  if (!svc) {
    throw new Error(`file upload service not found ${svcName}`);
  }

  return svc;
};

export const getUrlUploadService = (svcName: string): UrlUploadService => {
  const svc = urlUploadRegistry.get(svcName);
  if (!svc) {
    throw new Error(`url upload service not found ${svcName}`);
  }

  return svc;
};
