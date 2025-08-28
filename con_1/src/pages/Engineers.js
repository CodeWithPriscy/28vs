import { motion } from 'framer-motion';
const Engineers = () => {
  const MOCK_ENGINEER_DATA = [
    { engId: 'eng-001', engineerName: 'John Doe', region: 'Chennai', areas: 'T.Nagar, Porur', email: 'john.doe@example.com' },
    { engId: 'eng-002', engineerName: 'Jane Smith', region: 'Coimbatore', areas: 'R.S.Puram, Peelamedu', email: 'jane.smith@example.com' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-8 bg-gray-100 min-h-screen"
    >
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Engineer Management</h2>
        <p className="text-gray-600 mb-4">Here you can view, add, update, and delete engineer details.</p>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Region</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Areas</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {MOCK_ENGINEER_DATA.map(eng => (
                <tr key={eng.engId}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{eng.engId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{eng.engineerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{eng.region}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{eng.areas}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{eng.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
export default Engineers;

// import { motion } from 'framer-motion';

// const Engineers = () => {
//   const MOCK_ENGINEER_DATA = [
//     { engId: 'eng-001', engineerName: 'John Doe', region: 'Chennai', areas: 'T.Nagar, Porur', email: 'john.doe@example.com' },
//     { engId: 'eng-002', engineerName: 'Jane Smith', region: 'Coimbatore', areas: 'R.S.Puram, Peelamedu', email: 'jane.smith@example.com' },
//   ];

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="p-8 bg-gray-100 min-h-screen"
//     >
//       <div className="bg-white p-6 rounded-xl shadow-lg">
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">Engineer Management</h2>
//         <p className="text-gray-600 mb-4">Here you can view, add, update, and delete engineer details.</p>
//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Region</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Areas</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {MOCK_ENGINEER_DATA.map(eng => (
//                 <tr key={eng.engId}>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{eng.engId}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{eng.engineerName}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{eng.region}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{eng.areas}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{eng.email}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </motion.div>
//   );
// };
// export default Engineers;