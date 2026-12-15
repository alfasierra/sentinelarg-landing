// src/components/ReportPreview.jsx
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function ReportPreview() {
  const { t } = useTranslation();
  const [page, setPage] = useState(0);

  const pages = [
    // ---- PÁGINA 1: PORTADA + RESUMEN EJECUTIVO ----
    {
      label: t('report.page1', 'Resumen Ejecutivo'),
      content: (
        <div className="space-y-5">
          <div className="border-b-2 border-[#8B0000] pb-3">
            <p className="text-[10px] uppercase tracking-widest text-[#8B0000] font-bold">SentinelArg Cybersecurity</p>
            <h3 className="text-xl font-extrabold text-slate-900">Informe de Evaluación de Seguridad — EDICIÓN PRO</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-600 mt-2">
              <span><b>Objetivo:</b> 192.168.100.60</span>
              <span><b>Protocolo:</b> LINUX</span>
              <span><b>Fecha:</b> 14/12/2026</span>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Contextual Risk Score</p>
            <div className="flex items-end gap-3">
              <span className="text-4xl font-black text-[#8B0000]">87</span>
              <span className="text-slate-500 mb-1">/ 100</span>
            </div>
            <div className="relative mt-3 h-3 rounded-full bg-gradient-to-r from-green-500 via-yellow-400 to-red-600">
              <div className="absolute -top-1 h-5 w-1 bg-slate-900 rounded" style={{ left: '87%' }}></div>
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>BAJO</span><span>MEDIO</span><span>ALTO</span><span>CRÍTICO</span>
            </div>
          </div>

          <table className="w-full text-xs border border-slate-200">
            <thead className="bg-slate-800 text-white">
              <tr><th className="p-2 text-left">Severidad</th><th className="p-2 text-right">Cantidad</th><th className="p-2 text-right">%</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="p-2 font-bold text-[#8B0000]">CRÍTICO</td><td className="p-2 text-right">12</td><td className="p-2 text-right">13.5%</td></tr>
              <tr><td className="p-2 font-bold text-orange-600">ALTO</td><td className="p-2 text-right">20</td><td className="p-2 text-right">22.5%</td></tr>
              <tr><td className="p-2 font-bold text-yellow-600">MEDIO</td><td className="p-2 text-right">14</td><td className="p-2 text-right">15.7%</td></tr>
              <tr><td className="p-2 font-bold text-blue-600">BAJO</td><td className="p-2 text-right">6</td><td className="p-2 text-right">6.7%</td></tr>
              <tr><td className="p-2 font-bold text-slate-500">INFORMATIVO</td><td className="p-2 text-right">37</td><td className="p-2 text-right">41.6%</td></tr>
              <tr className="bg-slate-50 font-bold"><td className="p-2">TOTAL</td><td className="p-2 text-right">89</td><td className="p-2 text-right">100%</td></tr>
            </tbody>
          </table>

          <div className="text-xs text-slate-700 leading-relaxed">
            Se identificaron <b>89 hallazgos únicos</b> (deduplicados). <b>2 hallazgos</b> están vinculados a CVEs con <b>explotación activa confirmada</b> según el catálogo CISA KEV (feed de inteligencia v2026.12).
          </div>
        </div>
      ),
    },
    // ---- PÁGINA 2: HALLAZGOS DETALLADOS ----
    {
      label: t('report.page2', 'Hallazgos Críticos'),
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 border-b-2 border-[#8B0000] pb-2">Hallazgos Detallados (Críticos y Altos)</h3>

          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <div className="bg-[#8B0000] text-white px-3 py-2 text-sm font-bold flex items-center justify-between">
              <span>CVE-2026-109618</span>
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded">CRÍTICO · KEV</span>
            </div>
            <div className="p-3 text-xs space-y-1">
              <p><b>CVSS:</b> 9.2 · <b>Herramienta:</b> nuclei</p>
              <p className="text-slate-700">PHP usa <code className="bg-slate-100 px-1 rounded">longjmp()</code> para errores OOM, dejando memoria sin inicializar que puede derivar en RCE como el usuario del worker web.</p>
              <p><b>Remediación:</b> Upgrade a PHP 8.2.35 / 8.3.36 / 8.4.27 o posterior.</p>
              <p className="text-[#8B0000] font-bold">⚠ EXPLOTACIÓN ACTIVA CONFIRMADA (CISA KEV): prioridad INMEDIATA.</p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <div className="bg-[#8B0000] text-white px-3 py-2 text-sm font-bold flex items-center justify-between">
              <span>21/tcp (ftp)</span>
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded">CRÍTICO</span>
            </div>
            <div className="p-3 text-xs space-y-1">
              <p><b>CVSS:</b> 10.0 · <b>CVE:</b> CVE-2011-2523</p>
              <p className="text-slate-700">Backdoor permite RCE con solo enviar usuario <code className="bg-slate-100 px-1 rounded">:)</code>.</p>
              <p><b>Módulo MSF:</b> <code className="bg-slate-100 px-1 rounded text-emerald-700">exploit/unix/ftp/vsftpd_234_backdoor</code></p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <div className="bg-[#8B0000] text-white px-3 py-2 text-sm font-bold flex items-center justify-between">
              <span>139/tcp (netbios-ssn)</span>
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded">CRÍTICO</span>
            </div>
            <div className="p-3 text-xs space-y-1">
              <p className="text-slate-700">NetBIOS/SMBv1 expuesto. SMBv1 tiene EternalBlue (MS17-010) y otros RCEs críticos.</p>
              <p><b>Remediación:</b> DESACTIVAR SMBv1. Actualizar a SMBv3 con signing.</p>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 italic">+ 9 hallazgos críticos restantes: ver informe completo.</p>
        </div>
      ),
    },
    // ---- PÁGINA 3: GUÍA DE EXPLOTACIÓN VERIFICADA ----
    {
      label: t('report.page3', 'Guía de Explotación'),
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 border-b-2 border-[#8B0000] pb-2">Guía de Explotación Verificada (Metasploit)</h3>
          <table className="w-full text-[11px] border border-slate-200">
            <thead className="bg-slate-800 text-white">
              <tr><th className="p-2 text-left">Hallazgo</th><th className="p-2 text-left">Módulo</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              <tr><td className="p-2">21/tcp (ftp)</td><td className="p-2 text-emerald-700">exploit/unix/ftp/vsftpd_234_backdoor</td></tr>
              <tr><td className="p-2">139/tcp (netbios)</td><td className="p-2 text-emerald-700">exploit/multi/samba/usermap_script</td></tr>
              <tr><td className="p-2">3306/tcp (mysql)</td><td className="p-2 text-emerald-700">exploit/multi/mysql/mysql_authbypass_hashdump</td></tr>
              <tr><td className="p-2">3632/tcp (distccd)</td><td className="p-2 text-emerald-700">exploit/unix/misc/distcc_exec</td></tr>
              <tr><td className="p-2">8180/tcp (http)</td><td className="p-2 text-emerald-700">exploit/multi/http/tomcat_mgr_upload</td></tr>
              <tr><td className="p-2">6667/tcp (irc)</td><td className="p-2 text-emerald-700">exploit/unix/irc/unreal_ircd_3281_backdoor</td></tr>
            </tbody>
          </table>
          <div className="bg-amber-50 border-l-4 border-amber-500 p-3 text-[11px] text-slate-700">
            <b>Advertencia:</b> la ejecución de módulos requiere autorización escrita del cliente y se realiza únicamente desde el Exploit Lab con consentimiento explícito.
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-[11px] text-slate-700">
            <b>Attack Path:</b> Reconocimiento (26 servicios) → Explotación inicial (vsftpd, Apache CGI, Samba) → Escalada (12 credenciales débiles) → Movimiento lateral (SMB/NFS anónimos).
          </div>
        </div>
      ),
    },
    // ---- PÁGINA 4: COMPLIANCE ----
    {
      label: t('report.page4', 'Mapeo de Compliance'),
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 border-b-2 border-[#8B0000] pb-2">Mapeo de Compliance</h3>
          <table className="w-full text-[11px] border border-slate-200">
            <thead className="bg-slate-800 text-white">
              <tr><th className="p-2 text-left">Hallazgo</th><th className="p-2 text-left">OWASP</th><th className="p-2 text-left">CWE</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="p-2">CVE-2026-109618</td><td className="p-2">A06:2021</td><td className="p-2">CWE-1035</td></tr>
              <tr><td className="p-2">21/tcp (ftp)</td><td className="p-2">A06:2021</td><td className="p-2">CWE-78</td></tr>
              <tr><td className="p-2">23/tcp (telnet)</td><td className="p-2">A02:2021</td><td className="p-2">CWE-319</td></tr>
              <tr><td className="p-2">139/tcp (netbios)</td><td className="p-2">A03:2021</td><td className="p-2">CWE-78</td></tr>
              <tr><td className="p-2">2049/tcp (nfs)</td><td className="p-2">A01:2021</td><td className="p-2">CWE-732</td></tr>
              <tr><td className="p-2">8180/tcp (http)</td><td className="p-2">A07:2021</td><td className="p-2">CWE-1188</td></tr>
            </tbody>
          </table>
          <div className="text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded p-3">
            Metodología: OWASP Testing Guide v4.2 + marcos de cumplimiento (OWASP Top 10, MITRE ATT&CK, CWE, PCI-DSS) y priorización por explotación activa (CISA KEV).
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl">
      {/* Barra del lector (simula un viewer de PDF) */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          <span className="ml-3 text-xs text-gray-400 font-mono hidden sm:inline">informe-ejemplo-sentinelarg.pdf</span>
        </div>
        <span className="text-[10px] bg-[#8B0000] text-white px-2 py-0.5 rounded font-bold uppercase">EDICIÓN PRO</span>
      </div>

      {/* Lienzo del documento (papel blanco sobre visor oscuro) */}
      
      <div className="bg-white text-slate-800 rounded-lg p-5 md:p-7 max-h-[560px] overflow-y-auto shadow-inner">
        {pages[page].content}
      </div>

      {/* Controles de navegación */}
      <div className="flex items-center justify-between mt-4">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1 text-sm font-semibold transition"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          {t('report.prev', 'Anterior')}
        </button>

        <div className="flex items-center gap-2">
          {pages.map((p, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`px-3 py-1 rounded text-xs font-medium transition ${
                i === page ? 'bg-[#8B0000] text-white' : 'bg-slate-800 text-gray-400 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setPage((p) => Math.min(pages.length - 1, p + 1))}
          disabled={page === pages.length - 1}
          className="text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1 text-sm font-semibold transition"
        >
          {t('report.next', 'Siguiente')}
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      {/* Botón de descarga del PDF real */}
      <div className="text-center mt-5 pt-4 border-t border-slate-800">
        <a
          href="/reports/informe-ejemplo-sentinelarg.pdf"
          download
          className="inline-flex items-center bg-[#8B0000] hover:bg-red-800 text-white font-bold py-3 px-6 rounded-lg transition gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          {t('report.download', 'Descargar informe completo (PDF)')}
        </a>
      </div>
    </div>
  );
}