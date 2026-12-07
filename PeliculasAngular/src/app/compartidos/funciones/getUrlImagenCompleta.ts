import { environment } from "../../../environments/environment";

export function getUrlImagenCompleta(url: string | undefined): string | undefined {

  if (!url) {
    return undefined;
  }

  return `${environment.URLArchivos}${url}`;
}
