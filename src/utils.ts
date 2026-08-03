const mimeToExt = (mime: string): string => {
  const parts = mime.split('/');
  if (parts.length !== 2) {
    return '';
  }

  const candidate = parts[1].toLowerCase();
  const singleWord = /^[a-z]+$/.test(candidate);
  if (!singleWord) {
    return '';
  }

  const ext = '.' + candidate;

  return ext;
}

export const fetchFile = async (url: string): Promise<File> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch url content: ${response.status}`);
  }

  const blob = await response.blob();
  const name = crypto.randomUUID();
  const ext = mimeToExt(blob.type);
  const filename = name + ext;
  const file = new File([blob], filename, { type: blob.type });

  return file;
};
