interface MatchConfig {
  matchName: string;
  targetTeam: string;
  rivalTeam: string;
  allowedAmounts: number[];
  periods: Array<{
    label: string;
    value: 'FIRST_HALF' | 'SECOND_HALF';
    minMinute: number;
    maxMinute: number;
  }>;
  rules: string[];
}

export function getMatchConfig(): MatchConfig {
  return {
    matchName: 'México vs Ecuador',
    targetTeam: 'México',
    rivalTeam: 'Ecuador',
    allowedAmounts: [50, 100],
    periods: [
      {
        label: 'Primer tiempo',
        value: 'FIRST_HALF',
        minMinute: 1,
        maxMinute: 45
      },
      {
        label: 'Segundo tiempo',
        value: 'SECOND_HALF',
        minMinute: 46,
        maxMinute: 90
      }
    ],
    rules: [
      'Debes adivinar el minuto del primer gol de México.',
      'Solo puedes registrar una participación por usuario.',
      'Los montos permitidos son 50 o 100 pesos.',
      'El minuto debe coincidir con el periodo seleccionado.'
    ]
  };
}
