import type { PumpSystem } from '../lib/sample-data';

// Icon for the header
const HeaderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14v6m-3-3h6M6 10h2m-8 0h2m8 0h2M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

// DataRow component for consistent display
const DataRow = ({ label, value, unit = '' }: { label: string; value: string | number; unit?: string }) => (
  <div className="flex justify-between items-baseline">
    <span className="font-medium text-gray-600 text-xs sm:text-base">{label}:</span>
    <span className="text-gray-900 font-bold text-xs sm:text-base">{value} {unit}</span>
  </div>
);

interface PumpEquipmentInfoProps {
  pump: PumpSystem;
}

export default function PumpEquipmentInfo({ pump }: PumpEquipmentInfoProps) {
  return (
    // Removed outer div with card styling and header
    <div className="p-6 flex flex-col gap-4 flex-grow"> {/* This was the 'Body' div */}
      {pump.equipos.map((equipo, index) => (
        <div key={index} className="p-4 bg-gray-50 rounded-lg shadow-sm flex flex-col gap-2">
          <h3 className="font-bold text-base text-indigo-700">{equipo.tipo}</h3>
          <DataRow label="Marca" value={equipo.marca} />
          <DataRow label="Modelo" value={equipo.modelo} />
          <DataRow label="Serie" value={equipo.serie} />
          {equipo.tipo !== 'MOTOR' && equipo.horas_inicio !== undefined && <DataRow label="Horas Inicio" value={equipo.horas_inicio} />} 
          {equipo.tipo !== 'MOTOR' && equipo.horas_final !== undefined && <DataRow label="Horas Final" value={equipo.horas_final} />} 

          {/* Conditionally render Datos de Placa if this is the "BOMBA PRINCIPAL" */}
          {equipo.tipo === 'BOMBA PRINCIPAL' && pump.datos_placa && (
            <div className=""> {/* Removed pt-4 mt-4 border-t border-gray-200 */} 
              <DataRow label="GPM" value={pump.datos_placa.gpm} />
              <DataRow label="RPM" value={pump.datos_placa.rpm} />
              <DataRow label="Presión 100%" value={pump.datos_placa.presion_100_porciento} unit="PSI" />
              <DataRow label="Presión 150%" value={pump.datos_placa.presion_150_porciento} unit="PSI" />
              <DataRow label="Presión Máx." value={pump.datos_placa.max_presion} unit="PSI" />
            </div>
          )}
        </div>
      ))}

      {pump.documentacion_adjunta && pump.documentacion_adjunta.length > 0 && (
        <div className="pt-4 mt-4 border-t border-gray-200">
          <h3 className="mb-3 font-semibold text-gray-700 text-base">Documentación Adjunta</h3>
          <ul className="list-disc pl-5 space-y-1 text-base"> {/* Added text-base here */}
            {pump.documentacion_adjunta.map((doc, index) => (
              <li key={index}>
                <a href={doc.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                  {doc.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}