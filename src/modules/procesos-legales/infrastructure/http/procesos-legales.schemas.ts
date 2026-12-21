import { z } from "zod";
import { ETAPA_PROCESO_VALUES } from "../../domain/etapa-proceso.js";

export const createProcesoLegalSchema = z.object({
  cuenta_id: z.string().uuid(),
  /** Ignorado: compat con front que aún lo envía; el dueño sale de la cuenta. */
  cliente_id: z.string().uuid().optional(),
  numero_cuenta: z.string().trim().min(1),
  tipo: z.enum(["juridica", "extrajudicial", "acuerdo_de_pago"]),
  estado: z.enum(["activa", "cerrada", "en_proceso"]),
  etapa_proceso: z.enum(ETAPA_PROCESO_VALUES),
});

export const patchProcesoLegalSchema = createProcesoLegalSchema
  .omit({ cliente_id: true })
  .partial();

const ymdFecha = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "fecha debe ser YYYY-MM-DD");

export const createActuacionSchema = z.object({
  fecha: ymdFecha,
  descripcion: z.string().trim().min(1),
});

export const patchActuacionSchema = createActuacionSchema.partial().refine(
  (v) => v.fecha !== undefined || v.descripcion !== undefined,
  { message: "Indica al menos fecha o descripcion" },
);