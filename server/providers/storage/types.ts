export interface StoredObject {
  key: string
  url: string
  contentType: string
  size: number
}

export interface StorageProvider {
  put(input: { key: string; data: Uint8Array; contentType: string }): Promise<StoredObject>
  remove(key: string): Promise<void>
  getUrl(key: string): string
}
