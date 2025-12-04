import React, { useState } from 'react';
import {
  LayoutDashboard, Users, Calendar, CheckSquare,
  AlertTriangle, FileText, MessageSquare, Briefcase,
  Clock, ChevronRight, Plus, Send, CheckCircle, XCircle,
  MoreVertical, PieChart as PieChartIcon, BarChart2
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

// --- MOCK DATA ---

const projectsData = [
  { id: 1, name: "E-Commerce Revamp", client: "RetailCorp", status: "Active", progress: 75, deadline: "Oct 25" },
  { id: 2, name: "Internal HR Portal", client: "In-House", status: "Delayed", progress: 40, deadline: "Oct 15" },
  { id: 3, name: "Mobile App V2", client: "TechFlow", status: "Active", progress: 20, deadline: "Nov 30" },
  { id: 4, name: "Marketing Landing Page", client: "StartupX", status: "Completed", progress: 100, deadline: "Sep 30" },
];

const teamWorkload = [
  { name: "Dev Team", assigned: 12, completed: 8 },
  { name: "UI/UX", assigned: 8, completed: 5 },
  { name: "QA", assigned: 15, completed: 10 },
  { name: "Sales", assigned: 5, completed: 4 },
];

const projectHealthData = [
  { name: 'On Track', value: 65, color: '#10b981' }, // Emerald
  { name: 'At Risk', value: 20, color: '#f59e0b' }, // Amber
  { name: 'Delayed', value: 15, color: '#ef4444' }, // Red
];

const risksData = [
  { id: 1, project: "Internal HR Portal", issue: "Backend Dev stuck on API Auth", severity: "High", owner: "Dev-Lead" },
  { id: 2, project: "Mobile App V2", issue: "UI Screens pending approval", severity: "Medium", owner: "Designer-Sarah" },
  { id: 3, project: "E-Commerce Revamp", issue: "Payment Gateway integration delay", severity: "Low", owner: "Dev-Mike" },
];

const approvalQueue = [
  { id: 101, type: "UI Design", item: "Homepage Hero Section", project: "Mobile App V2", submittedBy: "Sarah (UI)", date: "Today, 10:00 AM" },
  { id: 102, type: "Deployment", item: "Staging Release v1.2", project: "E-Commerce Revamp", submittedBy: "Mike (Dev)", date: "Yesterday, 4:00 PM" },
];

const tasks = [
  { id: 1, title: "Design Checkout Flow", assignee: "Sarah (UI)", priority: "High", due: "Oct 12", status: "In Progress" },
  { id: 2, title: "API Integration", assignee: "Mike (Dev)", priority: "Critical", due: "Oct 10", status: "Pending" },
  { id: 3, title: "Write Test Cases", assignee: "Jen (QA)", priority: "Medium", due: "Oct 14", status: "Done" },
];

// --- COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 ${className}`}>
    {children}
  </div>
);

const Badge = ({ type }) => {
  const styles = {
    Active: "bg-blue-100 text-blue-700",
    Completed: "bg-green-100 text-green-700",
    Delayed: "bg-red-100 text-red-700",
    High: "bg-red-100 text-red-700",
    Critical: "bg-red-600 text-white",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-gray-100 text-gray-700",
    "In Progress": "bg-blue-50 text-blue-600",
    Pending: "bg-orange-50 text-orange-600",
    Done: "bg-green-50 text-green-600",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[type] || "bg-gray-100"}`}>
      {type}
    </span>
  );
};

// --- SECTIONS ---

const OverviewSection = () => (
  <div className="space-y-6">
    {/* Key Metrics */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-500 text-sm">Active Projects</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-2">12</h3>
          </div>
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <Briefcase size={20} />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm text-green-600">
          <ChevronRight size={16} /> <span>3 Launching this week</span>
        </div>
      </Card>
      
      <Card>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-500 text-sm">On-Time Delivery</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-2">94%</h3>
          </div>
          <div className="p-2 bg-green-50 text-green-600 rounded-lg">
            <Clock size={20} />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm text-gray-500">
          <span>Target: 90%</span>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-500 text-sm">Pending Approvals</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-2">5</h3>
          </div>
          <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
            <CheckSquare size={20} />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm text-orange-600">
          <span>2 Critical Deployments</span>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-500 text-sm">Open Risks</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-2">3</h3>
          </div>
          <div className="p-2 bg-red-50 text-red-600 rounded-lg">
            <AlertTriangle size={20} />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm text-red-600">
          <span>1 High Severity</span>
        </div>
      </Card>
    </div>

    {/* Charts Row */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <h4 className="text-lg font-bold text-gray-800 mb-4">Workload Distribution</h4>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={teamWorkload}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <RechartsTooltip cursor={{fill: '#f3f4f6'}} />
              <Legend />
              <Bar dataKey="assigned" name="Tasks Assigned" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="completed" name="Tasks Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <h4 className="text-lg font-bold text-gray-800 mb-4">Project Health</h4>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={projectHealthData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {projectHealthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>

    {/* Project List */}
    <Card>
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-lg font-bold text-gray-800">Active Projects Overview</h4>
        <button className="text-sm text-blue-600 font-medium hover:underline">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
            <tr>
              <th className="px-4 py-3 rounded-l-lg">Project Name</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Progress</th>
              <th className="px-4 py-3">Deadline</th>
              <th className="px-4 py-3 rounded-r-lg">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {projectsData.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 transition">
                <td className="px-4 py-4 font-medium text-gray-800">{p.name}</td>
                <td className="px-4 py-4 text-gray-600">{p.client}</td>
                <td className="px-4 py-4">
                  <div className="w-full bg-gray-200 rounded-full h-2.5 max-w-[100px]">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${p.progress}%` }}></div>
                  </div>
                  <span className="text-xs text-gray-500 mt-1 inline-block">{p.progress}%</span>
                </td>
                <td className="px-4 py-4 text-gray-600">{p.deadline}</td>
                <td className="px-4 py-4"><Badge type={p.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

const TaskManager = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold text-gray-800">Task Management</h2>
      <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
        <Plus size={18} /> Assign New Task
      </button>
    </div>

    <Card>
      <table className="w-full text-left">
        <thead className="border-b border-gray-200">
          <tr className="text-gray-500 text-sm">
            <th className="pb-3 pl-2">Task Name</th>
            <th className="pb-3">Assignee</th>
            <th className="pb-3">Priority</th>
            <th className="pb-3">Due Date</th>
            <th className="pb-3">Status</th>
            <th className="pb-3 text-right pr-2">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {tasks.map((task) => (
            <tr key={task.id} className="group hover:bg-gray-50">
              <td className="py-4 pl-2 font-medium text-gray-800">{task.title}</td>
              <td className="py-4 text-gray-600 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs text-indigo-700 font-bold">
                  {task.assignee.charAt(0)}
                </div>
                {task.assignee}
              </td>
              <td className="py-4"><Badge type={task.priority} /></td>
              <td className="py-4 text-gray-600">{task.due}</td>
              <td className="py-4"><Badge type={task.status} /></td>
              <td className="py-4 text-right pr-2">
                <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={18}/></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
       <Card>
         <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <AlertTriangle size={18} className="text-red-500"/>
            Issue & Risk Tracker
         </h4>
         <div className="space-y-4">
            {risksData.map(risk => (
              <div key={risk.id} className="p-3 border border-red-100 bg-red-50 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="text-sm font-bold text-red-800">{risk.issue}</p>
                    <p className="text-xs text-red-600">Project: {risk.project} • Owner: {risk.owner}</p>
                  </div>
                  <Badge type={risk.severity} />
              </div>
            ))}
         </div>
       </Card>
       
       <Card>
         <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <CheckSquare size={18} className="text-blue-500"/>
            Pending Approvals
         </h4>
         <div className="space-y-4">
            {approvalQueue.map(item => (
              <div key={item.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                <div>
                   <p className="text-sm font-semibold text-gray-800">{item.item}</p>
                   <p className="text-xs text-gray-500">{item.type} • {item.submittedBy}</p>
                </div>
                <div className="flex gap-2">
                   <button className="p-1 hover:bg-green-100 rounded text-green-600"><CheckCircle size={20}/></button>
                   <button className="p-1 hover:bg-red-100 rounded text-red-600"><XCircle size={20}/></button>
                </div>
              </div>
            ))}
         </div>
       </Card>
    </div>
  </div>
);

const TimelineView = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-800">Timeline & Gantt View</h2>
    <Card className="overflow-x-auto">
       <div className="min-w-[800px]">
          {/* Mock Gantt Header */}
          <div className="grid grid-cols-12 gap-2 mb-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
             <div className="col-span-3">Project / Phase</div>
             <div className="col-span-1">Week 1</div>
             <div className="col-span-1">Week 2</div>
             <div className="col-span-1">Week 3</div>
             <div className="col-span-1">Week 4</div>
             <div className="col-span-1">Week 5</div>
             <div className="col-span-1">Week 6</div>
             <div className="col-span-1">Week 7</div>
             <div className="col-span-1">Week 8</div>
             <div className="col-span-1">Week 9</div>
          </div>

          {/* E-Commerce Project Gantt */}
          <div className="mb-6">
             <div className="font-bold text-gray-800 mb-2">E-Commerce Revamp</div>
             <div className="space-y-2">
                <div className="grid grid-cols-12 gap-2 h-8 items-center bg-gray-50 rounded">
                   <div className="col-span-3 px-2 text-sm">Design Phase</div>
                   <div className="col-span-2 bg-blue-200 h-6 rounded mx-1 text-xs flex items-center justify-center text-blue-800">Completed</div>
                </div>
                <div className="grid grid-cols-12 gap-2 h-8 items-center bg-gray-50 rounded">
                   <div className="col-span-3 px-2 text-sm">Development</div>
                   <div className="col-start-6 col-span-3 bg-indigo-500 h-6 rounded mx-1 text-xs flex items-center justify-center text-white relative shadow-md">
                      In Progress
                      <div className="absolute -right-2 top-0 w-2 h-2 bg-red-500 rounded-full border border-white" title="Risk Alert"></div>
                   </div>
                </div>
                <div className="grid grid-cols-12 gap-2 h-8 items-center bg-gray-50 rounded">
                   <div className="col-span-3 px-2 text-sm">QA & Testing</div>
                   <div className="col-start-9 col-span-2 bg-gray-200 h-6 rounded mx-1 text-xs flex items-center justify-center text-gray-500 border border-dashed border-gray-400">Planned</div>
                </div>
             </div>
          </div>

          {/* HR Portal Project Gantt */}
           <div>
             <div className="font-bold text-gray-800 mb-2">Internal HR Portal</div>
             <div className="space-y-2">
                <div className="grid grid-cols-12 gap-2 h-8 items-center bg-gray-50 rounded">
                   <div className="col-span-3 px-2 text-sm">API Development</div>
                   <div className="col-start-4 col-span-2 bg-red-400 h-6 rounded mx-1 text-xs flex items-center justify-center text-white">Delayed</div>
                </div>
             </div>
          </div>
       </div>
    </Card>
  </div>
);

const ClientUpdates = () => (
    <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Client Updates Panel</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Client List */}
            <Card>
                <h4 className="font-bold text-gray-800 mb-4">Client Communications</h4>
                <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h5 className="font-bold text-gray-900">RetailCorp (E-Commerce)</h5>
                                <p className="text-xs text-gray-500">Last update: 2 days ago</p>
                            </div>
                            <button className="text-blue-600 text-sm font-medium hover:underline">View History</button>
                        </div>
                        <p className="text-sm text-gray-700 mb-3">
                            Pending Clarification: <span className="text-orange-600 font-medium">Payment Gateway Preference?</span>
                        </p>
                        <div className="flex gap-2">
                            <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-1.5 rounded text-sm hover:bg-gray-50">Log Call</button>
                            <button className="flex-1 bg-blue-600 text-white py-1.5 rounded text-sm hover:bg-blue-700 flex items-center justify-center gap-2">
                                <Send size={14}/> Send Update
                            </button>
                        </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                         <div className="flex justify-between items-start mb-2">
                            <div>
                                <h5 className="font-bold text-gray-900">TechFlow (Mobile App)</h5>
                                <p className="text-xs text-gray-500">Last update: Today</p>
                            </div>
                            <button className="text-blue-600 text-sm font-medium hover:underline">View History</button>
                        </div>
                        <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded w-max mb-3">Milestone Delivered</div>
                         <button className="w-full bg-indigo-100 text-indigo-700 py-1.5 rounded text-sm hover:bg-indigo-200 font-medium border border-indigo-200">
                            Generate Delivery Report
                         </button>
                    </div>
                </div>
            </Card>

            {/* Report Generator */}
            <Card>
                <h4 className="font-bold text-gray-800 mb-4">Daily Progress & Reporting</h4>
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Today's Summary</label>
                        <textarea rows="4" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="What major milestones were hit? Any blockers?"></textarea>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Team Health</label>
                            <select className="w-full p-2 border border-gray-300 rounded-lg">
                                <option>Good</option>
                                <option>Overloaded</option>
                                <option>Blocked</option>
                            </select>
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
                             <select className="w-full p-2 border border-gray-300 rounded-lg">
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button type="button" className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition font-medium">
                            Submit Daily PM Report
                        </button>
                    </div>
                </form>
            </Card>
        </div>
    </div>
);

// --- MAIN LAYOUT ---

const ProjectManagerDashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const navItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Task Board', icon: CheckSquare },
    { name: 'Timeline', icon: Calendar },
    { name: 'Approvals', icon: FileText },
    { name: 'Client Panel', icon: MessageSquare },
    { name: 'Team', icon: Users },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview': return <OverviewSection />;
      case 'Task Board': return <TaskManager />;
      case 'Timeline': return <TimelineView />;
      case 'Client Panel': return <ClientUpdates />;
      case 'Approvals': return <TaskManager />; // Reusing for demo, specific section built inside TaskManager
      default: return <OverviewSection />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Briefcase className="text-blue-400" /> PM Console
          </h1>
          <p className="text-xs text-slate-400 mt-1">Project Manager View</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium rounded-lg transition ${
                activeTab === item.name 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              {item.name}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-700">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-indigo-500"></div>
              <div>
                 <p className="text-sm font-medium">Alex Morgan</p>
                 <p className="text-xs text-slate-400">Senior PM</p>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <div>
             <h2 className="text-xl font-bold text-gray-800">{activeTab}</h2>
             <p className="text-sm text-gray-500">Oct 24, 2025 • Active Sprint: 12</p>
          </div>
          <div className="flex items-center gap-4">
             <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
                <MessageSquare size={20}/>
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
             </button>
             <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800">
                + New Project
             </button>
          </div>
        </header>

        <div className="p-8">
           {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default ProjectManagerDashboard;
