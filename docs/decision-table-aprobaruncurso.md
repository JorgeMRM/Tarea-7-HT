# Hoja de trabajo — Aprobación de curso por nota

> **Enunciado:**  
> Una universidad define que un estudiante **aprueba** un curso si su **nota es mayor o igual a 61**.  
> La nota válida está en el rango **0 a 100** inclusive.  
> Cualquier valor fuera de ese rango se considera **inválido**.

---

## 1) Clases de Equivalencia — `esAprobado(nota: number): boolean`

**Contrato de errores:**  
Si `nota` es `< 0`, `> 100`, `NaN`, `null`, `undefined` o no numérica → **Entrada inválida**.

**Particiones (clases) y salida esperada:**

- **Inválida inferior:** `(-∞, 0)` → **inválida**
- **Reprobada:** `[0, 60]` → `false`
- **Aprobada:** `[61, 100]` → `true`
- **Inválida superior:** `(100, +∞)` → **inválida**
- **No numérico/ausente:** `NaN`, `null`, `undefined`, cadenas → **inválida**

**Fronteras analizadas:** `0`, `60`, `61`, `100`, `101`.

### Casos representativos

| #  | Clase                     | nota       | Resultado esperado |
|----|---------------------------|------------|--------------------|
| 1  | Inválida inferior         | -1         | Inválida           |
| 2  | Reprobada — *frontera*    | 0          | Reprobado          |
| 3  | Reprobada — *frontera*    | 60         | Reprobado          |
| 4  | Aprobada — *frontera*     | 61         | Aprobado           |
| 5  | Aprobada — *frontera*     | 100        | Aprobado           |
| 6  | Inválida superior         | 101        | Inválida           |
| 7  | No numérico (NaN)         | NaN        | Inválida           |
| 8  | Ausente (null)            | null       | Inválida           |
| 9  | Ausente (undefined)       | undefined  | Inválida           |
| 10 | Tipo incorrecto (string)  | "90"       | Inválida           |

---

## 2) Análisis de Valores en la Frontera

Para cubrir cada borde de las clases:

- **0** (límite inferior válido) → Reprobado  
- **60** (límite superior de reprobación) → Reprobado  
- **61** (límite inferior de aprobación) → Aprobado  
- **100** (límite superior válido) → Aprobado  
- **-1** (justo por debajo del mínimo) → Inválida  
- **101** (justo por encima del máximo) → Inválida  

> Con estos 6 valores se logra una **alta cobertura** con un conjunto mínimo de pruebas.

---

## 3) Tabla de Decisión — `resultadoCurso(nota)`

**Condiciones**
1. `nota < 0 o nota > 100`  (C1)
2. `nota < 61`              (C2)
3. `61 ≤ nota ≤ 100`        (C3)

**Acciones**
- **A1:** Resultado = *Inválida*
- **A2:** Resultado = *Reprobado*
- **A3:** Resultado = *Aprobado*

> **Reglas de exclusión:**  
> Si C1 es **verdadera**, no se evalúan C2 ni C3.

| Regla | C1: <0 o >100 | C2: <61 | C3: 61–100 | **Acción**    |
|:----:|:--------------:|:-------:|:----------:|:-------------:|
| 1    | V              | –       | –          | **A1 Inválida** |
| 2    | F              | V       | –          | **A2 Reprobado** |
| 3    | F              | F       | V          | **A3 Aprobado**  |

**Leyenda:** V = Verdadero, F = Falso, “–” = No aplica.

---

### Nota final
- Este documento cubre: **clases de equivalencia**, **fronteras** y **tabla de decisión** para el mismo enunciado.  
- Puedes agregar tus **tests unitarios** tomando los **casos representativos** como base.
