// Maquetas de pantallas hechas en HTML y CSS, con datos ficticios. Son ilustración: van con aria-hidden
// y el texto que las acompaña describe lo que muestran.
import { e } from '../sitio.mjs';
import { icono, marca } from './iconos.mjs';

const txt = {
  es: {
    agenda: 'Agenda del día', hoy: 'Hoy', historia: 'Historia clínica', facturacion: 'Facturación', cartera: 'Cartera',
    farmacia: 'Farmacia', buscar: 'Buscar paciente, cita o factura…', atendidas: 'Atendidas', espera: 'En espera', proximas: 'Próximas',
    estados: ['Atendida', 'En consulta', 'Llegó', 'Programada'],
    tipos: ['Control', 'Primera vez', 'Control', 'Procedimiento'],
    firmada: 'Historia firmada', firmadaSub: 'Atención N.º 20481 · 10:42',
    cargos: 'Cargos con tarifa', cargosSub: 'Contrato aplicado automáticamente',
    motivo: 'Motivo de consulta', motivoTxt: 'Control de presión arterial. Refiere buena adherencia al tratamiento.',
    diagnostico: 'Diagnóstico', dxTxt: 'Hipertensión esencial (primaria)',
    signos: 'Signos vitales', firmar: 'Firmar',
    factura: 'Factura', paciente: 'Paciente', total: 'Total', consulta: 'Consulta de control', electro: 'Electrocardiograma',
    emitir: 'Emitir',
  },
  en: {
    agenda: 'Today’s schedule', hoy: 'Today', historia: 'Health record', facturacion: 'Billing', cartera: 'Receivables',
    farmacia: 'Pharmacy', buscar: 'Search patient, appointment or invoice…', atendidas: 'Seen', espera: 'Waiting', proximas: 'Upcoming',
    estados: ['Seen', 'In visit', 'Arrived', 'Scheduled'],
    tipos: ['Follow-up', 'New patient', 'Follow-up', 'Procedure'],
    firmada: 'Note signed', firmadaSub: 'Visit No. 20481 · 10:42',
    cargos: 'Charges at contract rate', cargosSub: 'Contract applied automatically',
    motivo: 'Chief complaint', motivoTxt: 'Blood pressure follow-up. Reports good adherence to treatment.',
    diagnostico: 'Diagnosis', dxTxt: 'Essential (primary) hypertension',
    signos: 'Vital signs', firmar: 'Sign',
    factura: 'Invoice', paciente: 'Patient', total: 'Total', consulta: 'Follow-up visit', electro: 'Electrocardiogram',
    emitir: 'Issue',
  },
};

// Nombres ficticios.
const citas = [
  ['08:00', 'Ana Ruiz'],
  ['08:20', 'Carlos Peña'],
  ['08:40', 'Lucía Mora'],
  ['09:00', 'Jorge Díaz'],
];

const filaCita = (x, [hora, nombre], i) => `
          <li class="mq-cita mq-cita-${i}">
            <span class="mq-hora">${hora}</span>
            <span class="mq-avatar">${e(nombre.split(' ').map((p) => p[0]).join(''))}</span>
            <span class="mq-nombre">${e(nombre)}<small>${e(x.tipos[i])}</small></span>
            <span class="mq-estado mq-estado-${i}">${e(x.estados[i])}</span>
          </li>`;

export function maquetaHeroe(idioma) {
  const x = txt[idioma];
  return `<div class="maqueta" aria-hidden="true">
      <div class="mq-ventana">
        <div class="mq-barra"><span></span><span></span><span></span><div class="mq-busqueda">${e(x.buscar)}</div></div>
        <div class="mq-cuerpo">
          <aside class="mq-lateral">
            ${marca('mq-logo')}
            <i class="activo"></i><i></i><i></i><i></i><i></i>
          </aside>
          <div class="mq-principal">
            <div class="mq-titulo"><b>${e(x.agenda)}</b><span>${e(x.hoy)}</span></div>
            <div class="mq-metricas">
              <div><b>14</b><small>${e(x.atendidas)}</small></div>
              <div><b>3</b><small>${e(x.espera)}</small></div>
              <div><b>9</b><small>${e(x.proximas)}</small></div>
            </div>
            <ul class="mq-citas">${citas.map((c, i) => filaCita(x, c, i)).join('')}
            </ul>
          </div>
        </div>
      </div>
      <div class="mq-flotante mq-flotante-1">${icono('check')}<div><b>${e(x.firmada)}</b><small>${e(x.firmadaSub)}</small></div></div>
      <div class="mq-flotante mq-flotante-2">${icono('factura')}<div><b>${e(x.cargos)}</b><small>${e(x.cargosSub)}</small></div></div>
    </div>`;
}

export function maquetaAgenda(idioma) {
  const x = txt[idioma];
  return `<div class="mq-mini" aria-hidden="true">
      <div class="mq-titulo"><b>${e(x.agenda)}</b><span>${e(x.hoy)}</span></div>
      <ul class="mq-citas">${citas.slice(0, 3).map((c, i) => filaCita(x, c, i)).join('')}</ul>
    </div>`;
}

export function maquetaHistoria(idioma) {
  const x = txt[idioma];
  return `<div class="mq-mini" aria-hidden="true">
      <div class="mq-titulo"><b>${e(x.historia)}</b><span>Ana Ruiz</span></div>
      <div class="mq-campo"><small>${e(x.motivo)}</small><p>${e(x.motivoTxt)}</p></div>
      <div class="mq-signos"><span>TA 128/82</span><span>FC 72</span><span>SpO₂ 98 %</span></div>
      <div class="mq-campo"><small>${e(x.diagnostico)}</small><p><b>I10</b> ${e(x.dxTxt)}</p></div>
      <div class="mq-acciones"><span class="mq-boton">${e(x.firmar)}</span></div>
    </div>`;
}

export function maquetaFactura(idioma) {
  const x = txt[idioma];
  return `<div class="mq-mini" aria-hidden="true">
      <div class="mq-titulo"><b>${e(x.factura)} FE-1042</b><span>${e(x.paciente)}: Ana Ruiz</span></div>
      <ul class="mq-lineas">
        <li><span>${e(x.consulta)}</span><b>1</b></li>
        <li><span>${e(x.electro)}</span><b>1</b></li>
      </ul>
      <div class="mq-total"><span>${e(x.cargosSub)}</span></div>
      <div class="mq-acciones"><span class="mq-boton">${e(x.emitir)}</span></div>
    </div>`;
}
