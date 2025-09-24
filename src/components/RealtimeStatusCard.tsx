import type { PumpSystem } from '../lib/sample-data';

// --- Icons ---
const TachometerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const EngineIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 16v-2m8-8h2M4 12H2m15.364 6.364l1.414 1.414M4.222 4.222l1.414 1.414m12.728 0l-1.414 1.414M5.636 18.364l-1.414 1.414" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18a6 6 0 100-12 6 6 0 000 12z" />
  </svg>
);

const BatteryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 20V10a2 2 0 00-2-2H6a2 2 0 00-2 2v10h10z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 10V4a2 2 0 012-2h4a2 2 0 012 2v6" />
  </svg>
);

const VoltageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const AmperageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0v6m-3-2.5h3m-3 2.5H7m9 0h-3m3 0v-6a1.5 1.5 0 00-3 0v6m3-2.5h-3" />
  </svg>
);

interface RealtimeStatusCardProps {
  pump: PumpSystem;
}

export default function RealtimeStatusCard({ pump }: RealtimeStatusCardProps) {
  if (!pump.estado_tiempo_real || !pump.modbus_data) {
    return null;
  }

  const {
    presion_sistema,
    voltaje_bateria_1,
    voltaje_bateria_2,
  } = pump.estado_tiempo_real;

  const {
    corriente_b1,
    corriente_b2,
    alarma_presion_aceite,
    alarma_temperatura_motor,
  } = pump.modbus_data;

  const { selector_en_auto, selector_en_off, selector_en_manual } = pump.modbus_data.nfpa_alarms;

  const getSelectorStatus = () => {
    if (selector_en_off) {
      return { status: 'Off', color: 'text-red-500' };
    }
    if (selector_en_manual) {
      return { status: 'Manual', color: 'text-yellow-500' };
    }
    if (selector_en_auto) {
      return { status: 'Automatico', color: 'text-green-500' };
    }
    return { status: 'Desconocido', color: 'text-gray-500' };
  };

  const selectorStatus = getSelectorStatus();

  // Reverted DataRow to original layout
  const DataRow = ({ label, value, unit = '', Icon }: { label: string; value: string | number; unit?: string; Icon?: React.ElementType }) => (
    <div className="flex justify-between items-baseline">
      <span className="font-medium text-gray-600 text-xs sm:text-sm flex items-center">
        {Icon && <Icon />} {label}:
      </span>
      <span className="text-gray-900 font-bold text-xs sm:text-sm">{value} {unit}</span>
    </div>
  );

  // Reverted StatusIndicator to original layout
  const StatusIndicator = ({ label, hasAlarm }: { label: string; hasAlarm: boolean }) => (
    <div className="flex justify-between items-center">
      <span className="font-medium text-gray-600 text-xs sm:text-sm">{label}:</span>
      <span className={`ml-2 font-bold text-xs sm:text-sm ${hasAlarm ? 'text-red-500' : 'text-green-500'}`}>
        {hasAlarm ? 'Alarma' : 'Normal'}
      </span>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gray-800 p-4">
        <h2 className="text-base font-bold text-white flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Estado en Tiempo Real
        </h2>
      </div>

      {/* Data Grid (now flex column) */}
      <div className="p-6 flex flex-col gap-6">
        {/* Selector Status */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-700 text-xs flex justify-between items-center"> {/* Changed flex items-center to flex justify-between items-center */}
            <span className="flex items-center">
              <TachometerIcon />
              Estado del Selector:
            </span>
            <span className={`${selectorStatus.color} text-xs sm:text-sm`}>{selectorStatus.status}</span> {/* Removed ml-1 as justify-between will handle spacing */}
          </h3>
        </div>

        {/* Pressure Section */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-700 text-xs flex justify-between items-center">
            <span className="flex items-center">
              <TachometerIcon />
              Presión del Sistema:
            </span>
            <span className="text-gray-900 font-bold text-xs sm:text-sm">{presion_sistema} PSI</span>
          </h3>
        </div>

        {/* Engine Status Section */}
        <div className="space-y-3">
          {/* Presión de Aceite */} 
          <h3 className="font-semibold text-gray-700 text-xs flex justify-between items-center">
            <span className="flex items-center">
              <EngineIcon /> {/* Moved EngineIcon here */} 
              Presión de Aceite:
            </span>
            <span className={`ml-2 font-bold text-xs sm:text-sm ${alarma_presion_aceite !== 0 ? 'text-red-500' : 'text-green-500'}`}>
              {alarma_presion_aceite !== 0 ? 'Alarma' : 'Normal'}
            </span>
          </h3>
          {/* Temperatura */} 
          <h3 className="font-semibold text-gray-700 text-xs flex justify-between items-center">
            <span className="flex items-center">
              <EngineIcon /> {/* Moved EngineIcon here */} 
              Temperatura:
            </span>
            <span className={`ml-2 font-bold text-xs sm:text-sm ${alarma_temperatura_motor !== 0 ? 'text-red-500' : 'text-green-500'}`}>
              {alarma_temperatura_motor !== 0 ? 'Alarma' : 'Normal'}
            </span>
          </h3>
        </div>

        {/* Battery Banks Section */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-700 text-xs flex items-center">
            <BatteryIcon />
            Bancos de Baterías
          </h3>
          <div className="ml-6 space-y-2">
            <h4 className="font-medium text-gray-600 text-xs">Batería 1</h4>
            <DataRow label="Voltaje" value={voltaje_bateria_1} unit="V" Icon={VoltageIcon} />
            <DataRow label="Amperaje" value={corriente_b1} unit="A" Icon={AmperageIcon} />
          </div>
          <div className="ml-6 space-y-2">
            <h4 className="font-medium text-gray-600 text-xs">Batería 2</h4>
            <DataRow label="Voltaje" value={voltaje_bateria_2} unit="V" Icon={VoltageIcon} />
            <DataRow label="Amperaje" value={corriente_b2} unit="A" Icon={AmperageIcon} />
          </div>
        </div>
      </div>
    </div>
  );
}
