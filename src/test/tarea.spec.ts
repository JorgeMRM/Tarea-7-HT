// src/test/tarea.spec.ts
import { describe, expect, test } from '@jest/globals';
import { esAprobado, resultadoCurso } from '../domain/tarea';

/**
 * Cobertura alineada con:
 * - Clases de equivalencia
 * - Análisis de valores en la frontera (0, 60, 61, 100, 101)
 * - Tabla de decisión (C1, C2, C3)
 */

describe('resultadoCurso — clases de equivalencia + fronteras', () => {
  // Inválidas
  test('Inválida: menor a 0', () => {
    expect(resultadoCurso(-1)).toBe('Inválida');
  });
  test('Inválida: mayor a 100', () => {
    expect(resultadoCurso(101)).toBe('Inválida');
  });
  test('Inválida: no numérico / NaN / undefined / null / Infinity', () => {
    expect(resultadoCurso(NaN)).toBe('Inválida');
    expect(resultadoCurso('90' as any)).toBe('Inválida');
    expect(resultadoCurso(undefined as any)).toBe('Inválida');
    expect(resultadoCurso(null as any)).toBe('Inválida');
    expect(resultadoCurso(Infinity as any)).toBe('Inválida');
  });

  // Reprobadas (fronteras incluidas)
  test('Reprobado en 0 (frontera inferior válida)', () => {
    expect(resultadoCurso(0)).toBe('Reprobado');
  });
  test('Reprobado en 60 (frontera superior de reprobación)', () => {
    expect(resultadoCurso(60)).toBe('Reprobado');
  });

  // Aprobadas (fronteras incluidas)
  test('Aprobado en 61 (frontera inferior de aprobación)', () => {
    expect(resultadoCurso(61)).toBe('Aprobado');
  });
  test('Aprobado en 100 (frontera superior válida)', () => {
    expect(resultadoCurso(100)).toBe('Aprobado');
  });
});

describe('esAprobado — wrapper booleano', () => {
  test('true para notas aprobadas (61 y 100)', () => {
    expect(esAprobado(61)).toBe(true);
    expect(esAprobado(100)).toBe(true);
  });

  test('false para reprobadas o inválidas', () => {
    expect(esAprobado(60)).toBe(false);
    expect(esAprobado(-1)).toBe(false);
    expect(esAprobado(101)).toBe(false);
    expect(esAprobado('90' as any)).toBe(false);
  });
});

/**
 * Tabla de decisión:
 * C1: nota < 0 || nota > 100  -> Inválida
 * C2: nota < 61               -> Reprobado (si !C1)
 * C3: 61 <= nota <= 100       -> Aprobado  (si !C1)
 */
describe('resultadoCurso — tabla de decisión', () => {
  test('Regla 1 (C1=V): Inválida', () => {
    expect(resultadoCurso(-5)).toBe('Inválida');
    expect(resultadoCurso(150)).toBe('Inválida');
  });

  test('Regla 2 (C1=F, C2=V): Reprobado', () => {
    expect(resultadoCurso(0)).toBe('Reprobado');
    expect(resultadoCurso(60)).toBe('Reprobado');
  });

  test('Regla 3 (C1=F, C2=F, C3=V): Aprobado', () => {
    expect(resultadoCurso(61)).toBe('Aprobado');
    expect(resultadoCurso(100)).toBe('Aprobado');
  });
});
