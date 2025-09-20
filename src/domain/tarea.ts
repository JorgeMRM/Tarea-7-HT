// src/domain/tarea.ts

export type ResultadoCurso = 'Inválida' | 'Reprobado' | 'Aprobado';

/**
 * Reglas:
 * - Inválida  si: tipo distinto de number, NaN, Infinity, < 0 o > 100.
 * - Reprobado si: 0 <= nota <= 60.
 * - Aprobado  si: 61 <= nota <= 100.
 */
export function resultadoCurso(nota: unknown): ResultadoCurso {
  // ✅ NO coercion: rechazamos todo lo que no sea number finito
  if (typeof nota !== 'number' || !Number.isFinite(nota)) {
    return 'Inválida';
  }

  if (nota < 0 || nota > 100) return 'Inválida';
  if (nota <= 60) return 'Reprobado';
  return 'Aprobado';
}

/** Conveniencia para 1) esAprobado(nota:number):boolean */
export function esAprobado(nota: unknown): boolean {
  return resultadoCurso(nota) === 'Aprobado';
}
