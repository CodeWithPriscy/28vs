const IncidentTable = ({ incidents }) => {
  if (!incidents || incidents.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <p className="text-gray-500">No active incidents to display.</p>
      </div>
    );
  };
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-8 overflow-x-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Latest Incidents</h2>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Region</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Area</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Time</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {incidents.map((incident) => (
            <tr key={incident.incId}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{incident.incId}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{incident.region}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{incident.area}</td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${incident.severity === 'High' ? 'text-red-600' : 'text-yellow-500'}`}>{incident.severity}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{incident.status}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(incident.startTime).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
  
export default IncidentTable;


// const IncidentTable = ({ incidents }) => {
//   if (!incidents || incidents.length === 0) {
//     return (
//       <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
//         <p className="text-gray-500">No active incidents to display.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white p-6 rounded-xl shadow-lg mt-8 overflow-x-auto">
//       <h2 className="text-2xl font-bold text-gray-800 mb-4">Latest Incidents</h2>
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Region</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Area</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Time</th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-200">
//           {incidents.map((incident) => (
//             <tr key={incident.incId}>
//               <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{incident.incId}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{incident.region}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{incident.area}</td>
//               <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${incident.severity === 'High' ? 'text-red-600' : 'text-yellow-500'}`}>{incident.severity}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{incident.status}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(incident.startTime).toLocaleString()}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };
// export default IncidentTable;