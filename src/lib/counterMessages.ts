/**
 * Mensagens do contador por faixa de cadastros da cidade.
 * Regra do plano da Fase 0: nunca exibir os números 0 ou 1 —
 * enquanto tem pouca gente, a mensagem celebra que a pessoa chegou primeiro.
 */

export function cityTierMessage(count: number, cityName: string): string {
  if (count <= 9) {
    return `Você está entre as primeiras estrelas a acender a Constelação em ${cityName}.`;
  }
  if (count <= 49) {
    return `A Constelação em ${cityName} está se formando — estrelas estão acendendo por aqui.`;
  }
  if (count <= 99) {
    return `A Constelação em ${cityName} está se formando — ${count} estrelas já acenderam por aqui.`;
  }
  return `${cityName} já tem ${count} estrelas reservadas — caminho aberto para as estrelas-guia.`;
}

export type NationalCounter = {
  showNumber: boolean;
  number: number | null;
  message: string;
};

export function nationalCounter(count: number): NationalCounter {
  if (count < 10) {
    return {
      showNumber: false,
      number: null,
      message: "As primeiras estrelas do Brasil estão se acendendo.",
    };
  }
  return {
    showNumber: true,
    number: count,
    message: "estrelas já reservadas no Brasil",
  };
}

/** Título do céu de uma cidade. Nunca mostra 0 ou 1. */
export function skyHeadline(count: number, cityName: string): string {
  if (count === 0) {
    return `Nenhuma estrela em ${cityName} ainda. Você pode ser a primeira.`;
  }
  if (count === 1) {
    return `Esta galáxia ainda está começando. Seja das primeiras a aparecer.`;
  }
  return `${count} estrelas em ${cityName}`;
}

/** Nota de crescimento semanal. Só aparece com 2 ou mais. */
export function weeklyNote(count: number): string | null {
  if (count < 2) return null;
  return `${count} novas esta semana`;
}
