import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Users, Building, Info, ChevronDown, ChevronUp } from 'lucide-react';

const SchoolInformationPage = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [expandedSection, setExpandedSection] = useState(null);

  const tabs = [
    { id: 'general', name: 'General Information', icon: <Info className="w-5 h-5" /> },
    { id: 'documents', name: 'Documents Required', icon: <FileText className="w-5 h-5" /> },
    { id: 'staff', name: 'Staff Details', icon: <Users className="w-5 h-5" /> },
    { id: 'infrastructure', name: 'Infrastructure', icon: <Building className="w-5 h-5" /> }
  ];

  const generalInfo = [
    { label: 'Name of the School', value: 'Sanskriti Public School' },
    { label: 'Affiliation Number', value: '531551' },
    { label: 'School Code', value: '41525' },
    { label: 'Address', value: 'Village Khandra,P.O Shera,Panipat,Haryana(132113)' },
    { label: 'Principal Name & Qualification', value: 'Mrs. Jyoti Gehlawat (M.A,M.Ed' },
    { label: 'School EmailId', value: 'spskhandra@gmail.com' },
    { label: 'Contact Details', value: '9050435037 , 8396035037' },
  ];

  const documentsRequired = [
    {
      documents: [
        'Fee Structure',
        'Annual Academic Calendar - Junior',
        'Annual Academic Calendar - Senior',
        'Exam Calendar',
        'List Of Management Committee',
        'List Of Parents Teachers Association',
        'Board Exams Result'

      ]
    }
  ];

  const staffDetails = [
    { department: 'Principal', count: 1 },
    { department: '>PGT', count: 11 },
    { department: '>TGT', count: 5 },
    { department: '>PRT',  count: 12 },
    { department: '>PTI', count: 1 },
    { department: 'Teachers Section Ratio',  count: '1:1.5' },
    { department: 'Details of Special Educator',count: 1 },
    { department: 'Details of Counsellor and Wellness Teacher',  count: 1 },
    { department: 'Total No of Teachers',  count: 28 },
  ];

  const infrastructure = [
    { facility: 'Total Campus Area of the School (in sq mtr)', details: '12473', },
    { facility: 'No. & Size of Classrooms (in sq mtr)', details: '22 (1087)', },
    { facility: 'No. & Size of Laboratories including Computer Labs (in sq mtr)', details: '5 (276)', },
    { facility: 'Internet Facility (Y/N)', details: 'Y', },
    { facility: 'No. of Girls Toilet', details: '12', },
    { facility: 'No. of Boys Toilets', details: '15', },
    { facility: 'Total Campus Area of the School (in sq mtr)', details: '12473', },
    { facility: 'No. of Staff Toilets', details: '8', },
    
  ];

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="relative h-[60vh] flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
                ></motion.div>
                
                <motion.div
                  animate={{
                    scale: [1.2, 1, 1.2],
                    rotate: [90, 0, 90],
                  }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-500/20 to-orange-500/20 rounded-full blur-3xl"
                ></motion.div>
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl text-white font-bold mb-4"
          >
            School Information
          </motion.h1>

          <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-6"
                    ></motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl opacity-90"
          >
            Complete details about our institution
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-lg p-2 mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.name}</span>
                <span className="sm:hidden">{tab.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* General Information */}
          {activeTab === 'general' && (
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <Info className="w-7 h-7" />
                  General Information
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider border-b">
                        Information
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider border-b">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {generalInfo.map((info, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="hover:bg-indigo-50 transition-colors"
                      >
                        <td className="px-6 py-4 font-semibold text-gray-800">{info.label}</td>
                        <td className="px-6 py-4 text-gray-600">{info.value}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Documents Required */}
       {activeTab === 'documents' && (
  <div className="space-y-6">
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        className="overflow-x-auto"
      >
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                S.No
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                Document Name
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {documentsRequired[0].documents.map((document, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-indigo-50 transition-colors"
              >
                <td className="px-6 py-4 font-semibold text-gray-800">
                  {index + 1}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {document}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  </div>
)}



          {/* Staff Details */}
          {activeTab === 'staff' && (
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <Users className="w-7 h-7" />
                  Staff Details
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider border-b">
                        Department
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider border-b">
                        Category
                      </th>
                      <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase tracking-wider border-b">
                        Count
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {staffDetails.map((staff, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="hover:bg-indigo-50 transition-colors"
                      >
                        <td className="px-6 py-4 font-semibold text-gray-800">{staff.department}</td>
                        <td className="px-6 py-4 text-gray-600">{staff.category}</td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center justify-center bg-indigo-100 text-indigo-700 font-bold px-4 py-2 rounded-full">
                            {staff.count}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                  {/* <tfoot className="bg-gradient-to-r from-indigo-50 to-purple-50">
                    <tr>
                      <td colSpan="2" className="px-6 py-4 text-right font-bold text-gray-800">
                        Total Staff Members:
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-6 py-2 rounded-full text-lg">
                          {staffDetails.reduce((sum, staff) => sum + staff.count, 0)}
                        </span>
                      </td>
                    </tr>
                  </tfoot> */}
                </table>
              </div>
            </div>
          )}

          {/* Infrastructure */}
          {activeTab === 'infrastructure' && (
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <Building className="w-7 h-7" />
                  Infrastructure Details
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider border-b">
                        Facility
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider border-b">
                        Details
                      </th>
                      {/* <th className="px-6 py-4 text-center text-sm font-bold text-gray-700 uppercase tracking-wider border-b">
                        Status
                      </th> */}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {infrastructure.map((item, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="hover:bg-indigo-50 transition-colors"
                      >
                        <td className="px-6 py-4 font-semibold text-gray-800">{item.facility}</td>
                        <td className="px-6 py-4 text-gray-600">{item.details}</td>
                        {/* <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center justify-center bg-green-100 text-green-700 font-semibold px-4 py-1 rounded-full text-sm">
                            {item.status}
                          </span>
                        </td> */}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default SchoolInformationPage;