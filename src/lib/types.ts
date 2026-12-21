export type Role = 'admin' | 'mantenimiento' | 'supervisor' | 'consulta';
export type AssetStatus = 'operativo' | 'fuera_servicio' | 'en_mantencion' | 'standby' | 'desincorporado';
export type Severity = 'urgente' | 'informativo';
export type FailureStatus = 'abierto' | 'en_revision' | 'gestion_compra' | 'resuelto' | 'cerrado';
export type FailureKind = 'falla' | 'hallazgo';
export type WOType = 'correctivo' | 'preventivo';
export type WOStatus = 'pendiente' | 'en_curso' | 'completada';

/** `aprueba_solped`: aprueba las SOLPED (Jefe de Mantenimiento). `aprueba_oc`: aprueba las órdenes de compra antes de enviarlas al proveedor. */
export interface Profile { id: string; nombre: string; email: string; rol: Role; aprueba_solped?: boolean; aprueba_oc?: boolean }
export interface Area { id: string; nombre: string; parent_id?: string | null }
export interface Asset {
  id: string; parent_id: string | null; area_id: string | null; tag: string; tipo: string;
  marca: string; modelo: string; serie: string; anio_fab: number | null;
  estado: AssetStatus; criticidad: string; diagnostico: string; es_componente: boolean;
}
export interface Assignment { id: string; profile_id: string; asset_id: string | null; area_id: string | null }
export interface Failure {
  id: string; numero: number; tipo: FailureKind; asset_id: string; reportado_por: string; severidad: Severity;
  detiene_produccion: boolean; inicio_detencion: string | null; liberacion: string | null;
  descripcion: string; causa_inmediata: string; extra: Record<string, string>;
  estado: FailureStatus; fotos: string[]; videos?: string[]; creado: string;
  fecha_inicio_solucion: string | null; nota_status: string; nota_solucion: string; encargado_id: string | null;
}
export interface Feedback { id: string; failure_id: string; autor: string; comentario: string; estado: FailureStatus | null; fotos?: string[]; creado: string }
export interface Plan {
  id: string; asset_id: string; nombre: string; tareas: string[]; frecuencia_dias: number;
  proxima_fecha: string; responsable: string | null;
}
export interface WorkOrder {
  id: string; failure_id: string | null; plan_id: string | null; asset_id: string; tipo: WOType;
  asignado_a: string | null; estado: WOStatus; descripcion: string; creado: string; inicio: string | null; fin: string | null;
}
export interface CostDoc {
  id: string; tipo: 'compra' | 'gasto' | 'factura'; numero: string; proveedor: string; monto: number;
  fecha: string; fecha_llegada?: string | null; failure_id: string | null; work_order_id: string | null; archivo: string | null;
}

export type PurchaseKind = 'repuestos' | 'servicios' | 'insumos';
export type PurchaseOrigin = 'falla' | 'preventivo' | 'stock';
export type SolpedStatus = 'pendiente_aprobacion' | 'rechazada' | 'espera_oc' | 'oc_por_aprobar' | 'oc_aprobada' | 'cerrada' | 'anulada';
export interface SolpedItem { descripcion: string; cantidad: number; unidad: string }
/** `archivo`: ruta en el almacenamiento (o data URL en modo demo) de la foto, escaneo o PDF de la cotización. */
export interface Quote { id: string; proveedor: string; monto: number; archivo: string; nota?: string }
export interface SolpedEvent { fecha: string; usuario: string; accion: string; nota?: string }
/** Solicitud de pedido (SOLPED) y todo su seguimiento: aprobación, orden de compra, factura y recepción. */
export interface Solped {
  id: string; numero: number; tipo: PurchaseKind; origen: PurchaseOrigin; failure_id: string | null; plan_id: string | null; asset_id: string | null;
  titulo: string; descripcion: string; items: SolpedItem[]; cotizaciones: Quote[]; cotizacion_elegida: string | null;
  solicitante: string; creado: string; estado: SolpedStatus;
  aprobado_por: string | null; fecha_aprobacion: string | null; nota_rechazo: string;
  oc_numero: string; oc_fecha: string | null; oc_monto: number | null; oc_archivo: string | null; oc_registrada_por: string | null;
  oc_aprobado_por: string | null; oc_fecha_aprobacion: string | null;
  factura_numero: string; factura_fecha: string | null; factura_monto: number | null; factura_archivo: string | null;
  recepcion_por: string | null; recepcion_fecha: string | null; recepcion_nota: string;
  historial: SolpedEvent[];
}

export interface Tables {
  profiles: Profile; areas: Area; assets: Asset; assignments: Assignment; failures: Failure;
  feedback: Feedback; plans: Plan; work_orders: WorkOrder; cost_docs: CostDoc; solpeds: Solped;
}
export type TableName = keyof Tables;
