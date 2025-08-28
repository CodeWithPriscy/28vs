import { motion } from 'framer-motion';
import IncidentTable from '../components/IncidentTable';
const Incidents = () => {
  const MOCK_INCIDENT_DATA = [
    { incId: 'inc-001', region: 'Chennai', area: 'T.Nagar', severity: 'High', status: 'pending', startTime: '2025-08-27T10:00:00' },
    { incId: 'inc-002', region: 'Madurai', area: 'Peraiyur', severity: 'Low', status: 'pending', startTime: '2025-08-27T10:15:00' },
    { incId: 'inc-003', region: 'Coimbatore', area: 'Ettimadai', severity: 'High', status: 'completed', startTime: '2025-08-27T08:00:00' },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-8 bg-gray-100 min-h-screen"
    >
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">All Incidents</h2>
        <IncidentTable incidents={MOCK_INCIDENT_DATA} />
      </div>
    </motion.div>
  );
};
export default Incidents;


// import IncidentTable from "../components/IncidentTable"
// import { motion } from 'framer-motion';

// const Incidents = () => {
//   const MOCK_INCIDENT_DATA = [
//     { incId: 'inc-001', region: 'Chennai', area: 'T.Nagar', severity: 'High', status: 'pending', startTime: '2025-08-27T10:00:00' },
//     { incId: 'inc-002', region: 'Madurai', area: 'Peraiyur', severity: 'Low', status: 'pending', startTime: '2025-08-27T10:15:00' },
//     { incId: 'inc-003', region: 'Coimbatore', area: 'Ettimadai', severity: 'High', status: 'completed', startTime: '2025-08-27T08:00:00' },
//   ];
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="p-8 bg-gray-100 min-h-screen"
//     >
//       <div className="bg-white p-6 rounded-xl shadow-lg">
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">All Incidents</h2>
//         <IncidentTable incidents={MOCK_INCIDENT_DATA} />
//       </div>
//     </motion.div>
//   );
// };
// export default Incidents;