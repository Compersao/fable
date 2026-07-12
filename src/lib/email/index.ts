/**
 * Adapter de e-mail — Release 1 não envia e-mails.
 *
 * A sequência de 5 e-mails da Fase 0 (boas-vindas, atualização, total local,
 * convite estrela-guia, lançamento) entra no Release 2 com um provedor real
 * (Resend foi a escolha histórica). Este adapter existe para que o ponto de
 * integração já esteja definido: trocar `consoleEmailAdapter` por um
 * `resendEmailAdapter` sem tocar no resto do código.
 */

export interface EmailAdapter {
  sendWelcome(to: string, cityName: string): Promise<void>;
}

export const consoleEmailAdapter: EmailAdapter = {
  async sendWelcome(to, cityName) {
    console.info(`[email:stub] welcome → ${to} (${cityName}) — envio real entra no Release 2`);
  },
};

export const emailAdapter: EmailAdapter = consoleEmailAdapter;
