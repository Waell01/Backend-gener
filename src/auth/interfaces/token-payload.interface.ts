// src/auth/interfaces/token-payload.interface.ts
export interface TokenPayload {
  /**
   * Identifiant unique de l'utilisateur (subject)
   * @example "clxjyz1230001w26keqxwqrjz"
   */
  sub: string;

  /**
   * Email de l'utilisateur (pour faciliter l'identification)
   * @example "user@example.com"
   */
  email: string;

  /**
   * Date de création du token (automatique via JwtService)
   * @example 1718901234
   */
  iat?: number;

  /**
   * Date d'expiration du token (automatique via JwtService)
   * @example 1718904834
   */
  exp?: number;
}