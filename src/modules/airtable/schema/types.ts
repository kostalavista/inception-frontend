interface IThumbnail {
  url: string;
  width: number;
  height: number;
}

export interface IAttachment {
  id: string;
  width: number;
  height: number;
  url: string;
  filename: string;
  size: number;
  type: string;
  thumbnails: {
    small: IThumbnail;
    large: IThumbnail;
    full: IThumbnail;
  };
}
