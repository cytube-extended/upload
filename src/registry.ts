import { catboxUploadFile, catboxUploadUrl } from "./services/catbox";
import { litterboxUploadFile, litterboxUploadUrl } from "./services/litterbox";
import { imgbbFileUpload, imgbbUploadUrl } from "./services/imgbb";

export const fileUploadRegistry = {
  catbox: catboxUploadFile,
  litterbox: litterboxUploadFile,
  imgbb: imgbbFileUpload,
} as const;

export const urlUploadRegistry = {
  catbox: catboxUploadUrl,
  litterbox: litterboxUploadUrl,
  imgbb: imgbbUploadUrl
} as const;

const fileUploadServiceNames = Object.keys(fileUploadRegistry);
const urlUploadServiceNames = Object.keys(urlUploadRegistry);

type FileUploadServiceName = keyof typeof fileUploadRegistry;
type UrlUploadServiceName = keyof typeof urlUploadRegistry;

type FileUploadService = typeof fileUploadRegistry[FileUploadServiceName];
type UrlUploadService = typeof urlUploadRegistry[UrlUploadServiceName];

const defaultFileUploadService: FileUploadServiceName = 'catbox';
const defaultUrlUploadService: UrlUploadServiceName = 'catbox';

export const getFileUploadService = (serviceName: string = defaultFileUploadService): FileUploadService => {
  const fileUploadServiceName = fileUploadServiceNames.includes(serviceName) ? serviceName as FileUploadServiceName : defaultFileUploadService;
  const fileUploadService = fileUploadRegistry[fileUploadServiceName];

  return fileUploadService;
}

export const getUrlUploadService = (serviceName: string = defaultUrlUploadService): UrlUploadService => {
  const urlUploadServiceName = urlUploadServiceNames.includes(serviceName) ? serviceName as UrlUploadServiceName : defaultUrlUploadService;
  const urlUploadService = urlUploadRegistry[urlUploadServiceName];

  return urlUploadService;
}
