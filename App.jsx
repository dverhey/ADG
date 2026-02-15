import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, FileText, Shield, Clock, CheckCircle2, AlertCircle, Eye, Download, ChevronRight, Users, Calendar, BarChart3, Plus, X, Edit2, Trash2, Upload, ArrowRight, CheckCircle } from 'lucide-react';

// Initial sample data
const initialWorkflowsData = [
  {
    id: 'WF-2026-001',
    title: 'Joint Strike Fighter Data Sharing Initiative',
    type: 'Data Sharing Agreement',
    classification: 'SECRET',
    status: 'In Review',
    stage: 'Privacy Review',
    requestor: 'MAJ Sarah Chen, F-35 Joint Program Office',
    assignedTo: 'Privacy Officer - CDR Martinez',
    created: '2026-01-15',
    deadline: '2026-03-01',
    priority: 'High',
    artifacts: ['PIA Draft', 'Data Flow Diagram'],
    progress: 45,
    description: 'Establish data sharing framework for F-35 maintenance data with coalition partners.',
    notes: []
  },
  {
    id: 'WF-2026-002',
    title: 'AI/ML Training Data Policy Update',
    type: 'Policy Development',
    classification: 'UNCLASSIFIED',
    status: 'Approved',
    stage: 'Implementation',
    requestor: 'Dr. James Park, CDAO',
    assignedTo: 'Data Governance Board',
    created: '2025-12-10',
    deadline: '2026-02-20',
    priority: 'Critical',
    artifacts: ['Policy Document', 'Implementation Plan', 'Training Materials'],
    progress: 85,
    description: 'Update department-wide policy for AI/ML training data governance and responsible AI use.',
    notes: []
  },
  {
    id: 'WF-2026-003',
    title: 'Logistics System ATO Renewal',
    type: 'Authorization to Operate',
    classification: 'CUI',
    status: 'Pending Approval',
    stage: 'Security Assessment',
    requestor: 'CPT Rodriguez, DLA',
    assignedTo: 'Security Team - LT Williams',
    created: '2026-01-28',
    deadline: '2026-04-15',
    priority: 'Medium',
    artifacts: ['Security Assessment', 'Risk Register'],
    progress: 60,
    description: 'Renewal of ATO for Defense Logistics Agency supply chain management system.',
    notes: []
  },
  {
    id: 'WF-2026-004',
    title: 'Coalition Intelligence Sharing Framework',
    type: 'Data Sharing Agreement',
    classification: 'TOP SECRET',
    status: 'In Review',
    stage: 'Legal Review',
    requestor: 'COL Anderson, DIA',
    assignedTo: 'Legal Counsel - Ms. Thompson',
    created: '2026-02-01',
    deadline: '2026-03-15',
    priority: 'Critical',
    artifacts: ['PIA Complete', 'Legal Analysis Draft'],
    progress: 30,
    description: 'Framework for sharing classified intelligence with Five Eyes partners.',
    notes: []
  },
  {
    id: 'WF-2026-005',
    title: 'Medical Records Privacy Assessment',
    type: 'Privacy Impact Assessment',
    classification: 'CUI',
    status: 'In Progress',
    stage: 'Data Inventory',
    requestor: 'Dr. Emily White, MHS',
    assignedTo: 'Privacy Officer - CDR Martinez',
    created: '2026-02-05',
    deadline: '2026-03-30',
    priority: 'Medium',
    artifacts: ['Data Inventory'],
    progress: 20,
    description: 'PIA for new electronic health records system deployment across MHS facilities.',
    notes: []
  }
];

const initialArtifactsData = [
  { id: 'ART-001', name: 'F-35 Data Sharing PIA', type: 'Privacy Impact Assessment', workflow: 'WF-2026-001', classification: 'SECRET', date: '2026-01-20', status: 'Draft', size: '2.4 MB' },
  { id: 'ART-002', name: 'AI/ML Data Governance Policy v2.0', type: 'Policy', workflow: 'WF-2026-002', classification: 'UNCLASSIFIED', date: '2026-01-05', status: 'Approved', size: '1.8 MB' },
  { id: 'ART-003', name: 'DLA Logistics ATO Package', type: 'Authorization', workflow: 'WF-2026-003', classification: 'CUI', date: '2026-02-01', status: 'Under Review', size: '5.2 MB' },
  { id: 'ART-004', name: 'Coalition Intel Sharing DSA', type: 'Data Sharing Agreement', workflow: 'WF-2026-004', classification: 'TOP SECRET', date: '2026-02-08', status: 'Draft', size: '3.1 MB' },
  { id: 'ART-005', name: 'MHS Privacy Framework', type: 'Privacy Impact Assessment', workflow: 'WF-2026-005', classification: 'CUI', date: '2026-02-10', status: 'In Progress', size: '1.5 MB' },
];

const workflowStages = {
  'Data Sharing Agreement': ['Initiation', 'Privacy Review', 'Legal Review', 'Security Review', 'Approval', 'Implementation'],
  'Policy Development': ['Initiation', 'Drafting', 'Review', 'Approval', 'Implementation'],
  'Privacy Impact Assessment': ['Initiation', 'Data Inventory', 'Risk Assessment', 'Review', 'Approval', 'Implementation'],
  'Authorization to Operate': ['Initiation', 'Security Assessment', 'Risk Analysis', 'Testing', 'Approval', 'Implementation']
};

const DataGovernanceDashboard = () => {
  // Load data from storage or use initial data
  const [workflows, setWorkflows] = useState(() => {
    try {
      const saved = localStorage.getItem('tracer-adg-workflows');
      return saved ? JSON.parse(saved) : initialWorkflowsData;
    } catch {
      return initialWorkflowsData;
    }
  });

  const [artifacts, setArtifacts] = useState(() => {
    try {
      const saved = localStorage.getItem('tracer-adg-artifacts');
      return saved ? JSON.parse(saved) : initialArtifactsData;
    } catch {
      return initialArtifactsData;
    }
  });

  const [selectedView, setSelectedView] = useState('dashboard');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);
  const [showNewWorkflowModal, setShowNewWorkflowModal] = useState(false);
  const [showNewArtifactModal, setShowNewArtifactModal] = useState(false);
  const [editingWorkflow, setEditingWorkflow] = useState(null);

  // Persist to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('tracer-adg-workflows', JSON.stringify(workflows));
  }, [workflows]);

  useEffect(() => {
    localStorage.setItem('tracer-adg-artifacts', JSON.stringify(artifacts));
  }, [artifacts]);

  const stats = useMemo(() => {
    return {
      total: workflows.length,
      inProgress: workflows.filter(w => w.status === 'In Progress' || w.status === 'In Review').length,
      pending: workflows.filter(w => w.status === 'Pending Approval').length,
      approved: workflows.filter(w => w.status === 'Approved').length,
      critical: workflows.filter(w => w.priority === 'Critical').length
    };
  }, [workflows]);

  const filteredWorkflows = useMemo(() => {
    return workflows.filter(w => {
      const matchesStatus = filterStatus === 'all' || w.status.toLowerCase().includes(filterStatus.toLowerCase());
      const matchesSearch = w.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           w.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           w.requestor.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [workflows, filterStatus, searchTerm]);

  const getClassificationColor = (classification) => {
    const colors = {
      'TOP SECRET': 'bg-orange-600 text-white',
      'SECRET': 'bg-red-600 text-white',
      'CUI': 'bg-purple-600 text-white',
      'UNCLASSIFIED': 'bg-green-600 text-white'
    };
    return colors[classification] || 'bg-gray-600 text-white';
  };

  const getStatusColor = (status) => {
    const colors = {
      'In Progress': 'bg-blue-500 text-white',
      'In Review': 'bg-yellow-500 text-black',
      'Pending Approval': 'bg-orange-500 text-white',
      'Approved': 'bg-green-600 text-white'
    };
    return colors[status] || 'bg-gray-500 text-white';
  };

  const getPriorityIcon = (priority) => {
    if (priority === 'Critical') return <AlertCircle className="w-4 h-4 text-red-600" />;
    if (priority === 'High') return <AlertCircle className="w-4 h-4 text-orange-500" />;
    return null;
  };

  const generateWorkflowId = () => {
    const year = new Date().getFullYear();
    const count = workflows.length + 1;
    return `WF-${year}-${String(count).padStart(3, '0')}`;
  };

  const generateArtifactId = () => {
    const count = artifacts.length + 1;
    return `ART-${String(count).padStart(3, '0')}`;
  };

  const createWorkflow = (workflowData) => {
    const newWorkflow = {
      id: generateWorkflowId(),
      created: new Date().toISOString().split('T')[0],
      artifacts: [],
      notes: [],
      progress: 5,
      ...workflowData
    };
    setWorkflows([...workflows, newWorkflow]);
    setShowNewWorkflowModal(false);
  };

  const updateWorkflow = (id, updates) => {
    setWorkflows(workflows.map(w => w.id === id ? { ...w, ...updates } : w));
  };

  const deleteWorkflow = (id) => {
    if (confirm('Are you sure you want to delete this workflow?')) {
      setWorkflows(workflows.filter(w => w.id !== id));
      setArtifacts(artifacts.filter(a => a.workflow !== id));
      setSelectedWorkflow(null);
    }
  };

  const advanceWorkflowStage = (workflow) => {
    const stages = workflowStages[workflow.type] || [];
    const currentIndex = stages.indexOf(workflow.stage);
    if (currentIndex < stages.length - 1) {
      const nextStage = stages[currentIndex + 1];
      const newProgress = Math.min(100, workflow.progress + 15);
      let newStatus = workflow.status;
      
      if (nextStage === 'Approval') newStatus = 'Pending Approval';
      if (nextStage === 'Implementation' && workflow.status === 'Pending Approval') newStatus = 'Approved';
      
      updateWorkflow(workflow.id, { 
        stage: nextStage, 
        progress: newProgress,
        status: newStatus 
      });
    }
  };

  const createArtifact = (artifactData) => {
    const newArtifact = {
      id: generateArtifactId(),
      date: new Date().toISOString().split('T')[0],
      ...artifactData
    };
    setArtifacts([...artifacts, newArtifact]);
    
    // Update workflow's artifact list
    const workflow = workflows.find(w => w.id === artifactData.workflow);
    if (workflow && !workflow.artifacts.includes(artifactData.name)) {
      updateWorkflow(artifactData.workflow, {
        artifacts: [...workflow.artifacts, artifactData.name]
      });
    }
    
    setShowNewArtifactModal(false);
  };

  const deleteArtifact = (id) => {
    if (confirm('Are you sure you want to delete this artifact?')) {
      setArtifacts(artifacts.filter(a => a.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white border-b-4 border-blue-500 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Shield className="w-10 h-10 text-blue-400" />
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Tracer ADG</h1>
                <p className="text-blue-200 text-sm mt-1">Automated Data Governance • Workflow & Artifact Management</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-200">Classification Level</div>
              <div className="text-lg font-bold text-yellow-400">SECRET//NOFORN</div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            {['dashboard', 'workflows', 'artifacts', 'analytics'].map(view => (
              <button
                key={view}
                onClick={() => setSelectedView(view)}
                className={`px-6 py-4 font-semibold text-sm uppercase tracking-wide transition-all ${
                  selectedView === view
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {view}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Dashboard View */}
        {selectedView === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="bg-white p-6 rounded-lg border-l-4 border-slate-600 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-slate-600 text-sm font-semibold uppercase">Total Workflows</div>
                <div className="text-4xl font-bold text-slate-900 mt-2">{stats.total}</div>
              </div>
              <div className="bg-white p-6 rounded-lg border-l-4 border-blue-600 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-slate-600 text-sm font-semibold uppercase">In Progress</div>
                <div className="text-4xl font-bold text-blue-600 mt-2">{stats.inProgress}</div>
              </div>
              <div className="bg-white p-6 rounded-lg border-l-4 border-orange-600 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-slate-600 text-sm font-semibold uppercase">Pending</div>
                <div className="text-4xl font-bold text-orange-600 mt-2">{stats.pending}</div>
              </div>
              <div className="bg-white p-6 rounded-lg border-l-4 border-green-600 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-slate-600 text-sm font-semibold uppercase">Approved</div>
                <div className="text-4xl font-bold text-green-600 mt-2">{stats.approved}</div>
              </div>
              <div className="bg-white p-6 rounded-lg border-l-4 border-red-600 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-slate-600 text-sm font-semibold uppercase">Critical Items</div>
                <div className="text-4xl font-bold text-red-600 mt-2">{stats.critical}</div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-4">
              <button 
                onClick={() => setShowNewWorkflowModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-lg"
              >
                <Plus className="w-5 h-5" />
                New Workflow
              </button>
              <button 
                onClick={() => setShowNewArtifactModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-lg"
              >
                <Upload className="w-5 h-5" />
                Upload Artifact
              </button>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-white">Active Workflows</h2>
                <span className="text-blue-300 text-sm">{workflows.length} total</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-100 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Title</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Classification</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Stage</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Deadline</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Progress</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {workflows.slice(0, 6).map(workflow => (
                      <tr key={workflow.id} className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getPriorityIcon(workflow.priority)}
                            <span className="font-mono text-sm font-semibold text-slate-900">{workflow.id}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-semibold text-slate-900">{workflow.title}</div>
                          <div className="text-sm text-slate-600">{workflow.type}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 text-xs font-bold rounded ${getClassificationColor(workflow.classification)}`}>
                            {workflow.classification}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 text-xs font-semibold rounded ${getStatusColor(workflow.status)}`}>
                            {workflow.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{workflow.stage}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-slate-500" />
                            <span className="text-sm text-slate-700">{workflow.deadline}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-slate-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all" 
                                style={{ width: `${workflow.progress}%` }}
                              />
                            </div>
                            <span className="text-sm font-semibold text-slate-700">{workflow.progress}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => setSelectedWorkflow(workflow)}
                            className="p-2 text-blue-600 hover:bg-blue-100 rounded transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Workflows View */}
        {selectedView === 'workflows' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex gap-4 flex-wrap items-center">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search workflows by ID, title, or requestor..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="in progress">In Progress</option>
                  <option value="in review">In Review</option>
                  <option value="pending">Pending Approval</option>
                  <option value="approved">Approved</option>
                </select>
                <button 
                  onClick={() => setShowNewWorkflowModal(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  <Plus className="w-5 h-5" />
                  New Workflow
                </button>
              </div>
            </div>

            {/* Workflow Cards */}
            <div className="grid grid-cols-1 gap-4">
              {filteredWorkflows.map(workflow => (
                <div key={workflow.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden border-l-4 border-blue-600">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          {getPriorityIcon(workflow.priority)}
                          <span className="font-mono text-sm font-bold text-slate-600">{workflow.id}</span>
                          <span className={`px-2 py-1 text-xs font-bold rounded ${getClassificationColor(workflow.classification)}`}>
                            {workflow.classification}
                          </span>
                          <span className={`px-3 py-1 text-xs font-semibold rounded ${getStatusColor(workflow.status)}`}>
                            {workflow.status}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{workflow.title}</h3>
                        <p className="text-sm text-slate-600 mb-3">{workflow.type}</p>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="text-slate-500 font-semibold">Requestor</div>
                            <div className="text-slate-900">{workflow.requestor}</div>
                          </div>
                          <div>
                            <div className="text-slate-500 font-semibold">Assigned To</div>
                            <div className="text-slate-900">{workflow.assignedTo}</div>
                          </div>
                          <div>
                            <div className="text-slate-500 font-semibold">Current Stage</div>
                            <div className="text-slate-900 font-semibold">{workflow.stage}</div>
                          </div>
                          <div>
                            <div className="text-slate-500 font-semibold">Deadline</div>
                            <div className="text-slate-900">{workflow.deadline}</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="ml-4 flex gap-2">
                        <button 
                          onClick={() => advanceWorkflowStage(workflow)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-sm flex items-center gap-2"
                          disabled={workflow.stage === 'Implementation'}
                        >
                          Advance <ArrowRight className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setSelectedWorkflow(workflow)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm flex items-center gap-2"
                        >
                          View <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <FileText className="w-4 h-4" />
                          <span>{workflow.artifacts.length} Artifact{workflow.artifacts.length !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-slate-700">Progress: {workflow.progress}%</span>
                          <div className="w-32 bg-slate-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all" 
                              style={{ width: `${workflow.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Artifacts View */}
        {selectedView === 'artifacts' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button 
                onClick={() => setShowNewArtifactModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                <Upload className="w-5 h-5" />
                Upload Artifact
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-4">
                <h2 className="text-xl font-bold text-white">Artifact Library</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-100 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">Artifact ID</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">Workflow</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">Classification</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">Size</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {artifacts.map(artifact => (
                      <tr key={artifact.id} className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap font-mono text-sm font-semibold text-slate-900">{artifact.id}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-blue-600" />
                            <span className="font-semibold text-slate-900">{artifact.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-700">{artifact.type}</td>
                        <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-blue-600 cursor-pointer hover:underline"
                            onClick={() => {
                              const wf = workflows.find(w => w.id === artifact.workflow);
                              if (wf) setSelectedWorkflow(wf);
                            }}>
                          {artifact.workflow}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-bold rounded ${getClassificationColor(artifact.classification)}`}>
                            {artifact.classification}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{artifact.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-semibold rounded ${
                            artifact.status === 'Approved' ? 'bg-green-100 text-green-800' :
                            artifact.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {artifact.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{artifact.size}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex gap-2">
                            <button className="p-2 text-blue-600 hover:bg-blue-100 rounded transition-colors" title="View">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-green-600 hover:bg-green-100 rounded transition-colors" title="Download">
                              <Download className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => deleteArtifact(artifact.id)}
                              className="p-2 text-red-600 hover:bg-red-100 rounded transition-colors" 
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Analytics View */}
        {selectedView === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Workflow by Type */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Workflows by Type
                </h3>
                <div className="space-y-3">
                  {['Data Sharing Agreement', 'Policy Development', 'Privacy Impact Assessment', 'Authorization to Operate'].map((type, idx) => {
                    const count = workflows.filter(w => w.type === type).length;
                    const percent = workflows.length > 0 ? (count / workflows.length) * 100 : 0;
                    return (
                      <div key={type}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-semibold text-slate-700">{type}</span>
                          <span className="text-slate-600">{count}</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all ${['bg-blue-600', 'bg-green-600', 'bg-purple-600', 'bg-orange-600'][idx]}`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Classification Distribution */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-600" />
                  Classification Distribution
                </h3>
                <div className="space-y-3">
                  {['TOP SECRET', 'SECRET', 'CUI', 'UNCLASSIFIED'].map((classification) => {
                    const count = workflows.filter(w => w.classification === classification).length;
                    const percent = workflows.length > 0 ? (count / workflows.length) * 100 : 0;
                    return (
                      <div key={classification}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${getClassificationColor(classification)}`}>
                            {classification}
                          </span>
                          <span className="text-slate-600">{count} workflows</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-red-600 h-2 rounded-full transition-all"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-600" />
                Upcoming Deadlines
              </h3>
              <div className="space-y-2">
                {workflows
                  .filter(w => w.status !== 'Approved')
                  .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
                  .slice(0, 5)
                  .map(workflow => (
                    <div key={workflow.id} className="flex items-center justify-between p-3 bg-slate-50 rounded hover:bg-blue-50 transition-colors cursor-pointer"
                         onClick={() => setSelectedWorkflow(workflow)}>
                      <div className="flex items-center gap-3">
                        {getPriorityIcon(workflow.priority)}
                        <div>
                          <div className="font-semibold text-slate-900">{workflow.title}</div>
                          <div className="text-sm text-slate-600">{workflow.id} • {workflow.stage}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-orange-600">
                        <Calendar className="w-4 h-4" />
                        {workflow.deadline}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Workflow Detail Modal */}
      {selectedWorkflow && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedWorkflow(null)}>
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-4 flex justify-between items-center sticky top-0">
              <h2 className="text-xl font-bold text-white">Workflow Details</h2>
              <button onClick={() => setSelectedWorkflow(null)} className="text-white hover:text-slate-300">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  <span className="font-mono text-lg font-bold text-slate-900">{selectedWorkflow.id}</span>
                  <span className={`px-3 py-1 text-xs font-bold rounded ${getClassificationColor(selectedWorkflow.classification)}`}>
                    {selectedWorkflow.classification}
                  </span>
                  <span className={`px-3 py-1 text-xs font-semibold rounded ${getStatusColor(selectedWorkflow.status)}`}>
                    {selectedWorkflow.status}
                  </span>
                  <span className={`px-3 py-1 text-xs font-semibold rounded ${
                    selectedWorkflow.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                    selectedWorkflow.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                    selectedWorkflow.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {selectedWorkflow.priority} Priority
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{selectedWorkflow.title}</h3>
                <p className="text-slate-600">{selectedWorkflow.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                <div>
                  <div className="text-sm font-semibold text-slate-500">Type</div>
                  <div className="text-slate-900">{selectedWorkflow.type}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-500">Current Stage</div>
                  <div className="text-slate-900 font-semibold">{selectedWorkflow.stage}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-500">Requestor</div>
                  <div className="text-slate-900">{selectedWorkflow.requestor}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-500">Assigned To</div>
                  <div className="text-slate-900">{selectedWorkflow.assignedTo}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-500">Created</div>
                  <div className="text-slate-900">{selectedWorkflow.created}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-500">Deadline</div>
                  <div className="text-slate-900">{selectedWorkflow.deadline}</div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-900">Progress</span>
                  <span className="text-sm font-semibold text-blue-600">{selectedWorkflow.progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div 
                    className="bg-blue-600 h-3 rounded-full transition-all" 
                    style={{ width: `${selectedWorkflow.progress}%` }}
                  />
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Associated Artifacts ({selectedWorkflow.artifacts.length})
                </h4>
                <div className="space-y-2">
                  {selectedWorkflow.artifacts.map((artName, idx) => {
                    const artifact = artifacts.find(a => a.name === artName);
                    return (
                      <div key={idx} className="p-3 bg-slate-50 rounded flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-blue-600" />
                          <span className="text-slate-900">{artName}</span>
                          {artifact && (
                            <span className="text-xs text-slate-500">({artifact.size})</span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button className="p-1 text-blue-600 hover:bg-blue-100 rounded">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-1 text-green-600 hover:bg-green-100 rounded">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  {selectedWorkflow.artifacts.length === 0 && (
                    <p className="text-sm text-slate-500 italic">No artifacts yet</p>
                  )}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <button 
                  onClick={() => {
                    advanceWorkflowStage(selectedWorkflow);
                    setSelectedWorkflow(workflows.find(w => w.id === selectedWorkflow.id));
                  }}
                  className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center gap-2"
                  disabled={selectedWorkflow.stage === 'Implementation'}
                >
                  <ArrowRight className="w-5 h-5" />
                  Advance to Next Stage
                </button>
                <button 
                  onClick={() => setEditingWorkflow(selectedWorkflow)}
                  className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button 
                  onClick={() => {
                    deleteWorkflow(selectedWorkflow.id);
                    setSelectedWorkflow(null);
                  }}
                  className="px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Workflow Modal */}
      {showNewWorkflowModal && (
        <NewWorkflowForm
          onClose={() => setShowNewWorkflowModal(false)}
          onCreate={createWorkflow}
        />
      )}

      {/* New Artifact Modal */}
      {showNewArtifactModal && (
        <NewArtifactForm
          workflows={workflows}
          onClose={() => setShowNewArtifactModal(false)}
          onCreate={createArtifact}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 mt-12 border-t-4 border-blue-500">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center text-sm">
            <div>
              <p>Department of Defense • Tracer ADG (Automated Data Governance)</p>
              <p className="mt-1">For Official Use Only • Authorized Users Only • Prototype v1.0</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-yellow-400">CLASSIFICATION: SECRET//NOFORN</p>
              <p className="mt-1">System maintained by CDAO</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// New Workflow Form Component
const NewWorkflowForm = ({ onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    title: '',
    type: 'Data Sharing Agreement',
    classification: 'CUI',
    priority: 'Medium',
    requestor: '',
    assignedTo: '',
    deadline: '',
    description: '',
    status: 'In Progress',
    stage: 'Initiation'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex justify-between items-center sticky top-0">
          <h2 className="text-xl font-bold text-white">Create New Workflow</h2>
          <button onClick={onClose} className="text-white hover:text-slate-300">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., New Intelligence Sharing Framework"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Type *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value, stage: 'Initiation'})}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Data Sharing Agreement</option>
                <option>Policy Development</option>
                <option>Privacy Impact Assessment</option>
                <option>Authorization to Operate</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Classification *</label>
              <select
                value={formData.classification}
                onChange={(e) => setFormData({...formData, classification: e.target.value})}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>UNCLASSIFIED</option>
                <option>CUI</option>
                <option>SECRET</option>
                <option>TOP SECRET</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Priority *</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Deadline *</label>
              <input
                type="date"
                required
                value={formData.deadline}
                onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Requestor *</label>
            <input
              type="text"
              required
              value={formData.requestor}
              onChange={(e) => setFormData({...formData, requestor: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., CPT John Smith, USAF"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Assigned To *</label>
            <input
              type="text"
              required
              value={formData.assignedTo}
              onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Privacy Officer - CDR Martinez"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              placeholder="Brief description of the workflow purpose and scope..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Create Workflow
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// New Artifact Form Component
const NewArtifactForm = ({ workflows, onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Privacy Impact Assessment',
    workflow: workflows[0]?.id || '',
    classification: 'CUI',
    status: 'Draft',
    size: '1.2 MB'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Upload New Artifact</h2>
          <button onClick={onClose} className="text-white hover:text-slate-300">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Artifact Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="e.g., System Security Plan v1.0"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Type *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option>Privacy Impact Assessment</option>
                <option>Data Sharing Agreement</option>
                <option>Policy</option>
                <option>Authorization</option>
                <option>Security Assessment</option>
                <option>Risk Analysis</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Classification *</label>
              <select
                value={formData.classification}
                onChange={(e) => setFormData({...formData, classification: e.target.value})}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option>UNCLASSIFIED</option>
                <option>CUI</option>
                <option>SECRET</option>
                <option>TOP SECRET</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Associated Workflow *</label>
            <select
              value={formData.workflow}
              onChange={(e) => setFormData({...formData, workflow: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {workflows.map(w => (
                <option key={w.id} value={w.id}>{w.id} - {w.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Status *</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option>Draft</option>
              <option>Under Review</option>
              <option>In Progress</option>
              <option>Approved</option>
            </select>
          </div>

          <div className="p-4 border-2 border-dashed border-slate-300 rounded-lg text-center">
            <Upload className="w-12 h-12 text-slate-400 mx-auto mb-2" />
            <p className="text-sm text-slate-600">Click to upload or drag and drop</p>
            <p className="text-xs text-slate-500 mt-1">PDF, DOCX, XLSX (Max 50MB)</p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Upload Artifact
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DataGovernanceDashboard;