-- CreateTable
CREATE TABLE "actuaciones_juridicas" (
    "id" TEXT NOT NULL,
    "proceso_legal_id" TEXT NOT NULL,
    "fecha" DATE NOT NULL,
    "descripcion" TEXT NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "actuaciones_juridicas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_actuaciones_proceso_fecha" ON "actuaciones_juridicas"("proceso_legal_id", "fecha");

-- CreateIndex
CREATE INDEX "idx_actuaciones_juridicas_deleted_at" ON "actuaciones_juridicas"("deleted_at");

-- AddForeignKey
ALTER TABLE "actuaciones_juridicas" ADD CONSTRAINT "actuaciones_juridicas_proceso_legal_id_fkey" FOREIGN KEY ("proceso_legal_id") REFERENCES "procesos_legales"("id") ON DELETE CASCADE ON UPDATE CASCADE;
