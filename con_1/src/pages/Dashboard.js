import React from "react";
import { motion } from 'framer-motion';
import IncidentTable from '../components/IncidentTable';
import MapView from '../components/MapView';
const Dashboard = () => {
  const MOCK_INCIDENT_DATA = [
    { incId: 'inc-001', region: 'Chennai', area: 'T.Nagar', severity: 'High', status: 'pending', startTime: '2025-08-27T10:00:00' },
    { incId: 'inc-002', region: 'Madurai', area: 'Peraiyur', severity: 'Low', status: 'pending', startTime: '2025-08-27T10:15:00' },
    { incId: 'inc-003', region: 'Coimbatore', area: 'Ettimadai', severity: 'High', status: 'completed', startTime: '2025-08-27T08:00:00' },
  ];
  const pendingIncidents = MOCK_INCIDENT_DATA.filter(inc => inc.status !== 'completed');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-8 space-y-8 bg-gray-100 min-h-screen"
    >
      <MapView incidents={MOCK_INCIDENT_DATA} />
      <IncidentTable incidents={pendingIncidents} />
    </motion.div>
  );
};
export default Dashboard;

// const Dashboard = () => {
//   const MOCK_INCIDENT_DATA = [
//     { incId: 'inc-001', region: 'Chennai', area: 'T.Nagar', severity: 'High', status: 'pending', startTime: '2025-08-27T10:00:00' },
//     { incId: 'inc-002', region: 'Madurai', area: 'Peraiyur', severity: 'Low', status: 'pending', startTime: '2025-08-27T10:15:00' },
//     { incId: 'inc-003', region: 'Coimbatore', area: 'Ettimadai', severity: 'High', status: 'completed', startTime: '2025-08-27T08:00:00' },
//   ];
//   const pendingIncidents = MOCK_INCIDENT_DATA.filter(inc => inc.status !== 'completed');

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="p-8 space-y-8 bg-gray-100 min-h-screen"
//     >
//       <MapView incidents={MOCK_INCIDENT_DATA} />
//       <IncidentTable incidents={pendingIncidents} />
//     </motion.div>
//   );
// };
// export default Dashboard;