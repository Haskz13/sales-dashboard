import React, { useState, useMemo } from 'react';
import { User, TrendingUp, Calendar, Target, Mail, Phone, Copy, Star, DollarSign, Users, Building, BookOpen, BarChart3, Clock, CheckCircle, AlertCircle, Plus, Search, Filter, Archive, Edit, Trash2, ExternalLink, Sparkles, Shield, Send, MessageSquare, PieChart, FileText } from 'lucide-react';

const TrainingSalesIntelligence = () => {
  const [activeTab, setActiveTab] = useState('upsells');
  const [clientProfile, setClientProfile] = useState({
    name: '',
    title: '',
    organization: '',
    initialCourse: '',
    urgency: 'medium'
  });

  // Contact management
  const [savedContacts, setSavedContacts] = useState([]);
  const [selectedContactId, setSelectedContactId] = useState(null);

  const [courseRecommendations, setCourseRecommendations] = useState([]);
  const [spokenEmail, setSpokenEmail] = useState('');
  const [coldEmail, setColdEmail] = useState('');
  const [isGeneratingCourses, setIsGeneratingCourses] = useState(false);
  const [isGeneratingSpoken, setIsGeneratingSpoken] = useState(false);
  const [isGeneratingCold, setIsGeneratingCold] = useState(false);
  const [error, setError] = useState(null);

  // Enhanced event tracking state
  const [events, setEvents] = useState([]);

  // Enhanced bid tracking state
  const [bids, setBids] = useState([]);

  // Auto-calculate pricing with realistic discounts
  const calculatePricing = (basePrice = 2995) => {
    const webPrice = basePrice.toFixed(2);
    const discountPercent = Math.floor(Math.random() * 20) + 35; // 35-55% discount
    const monthPrice = (basePrice * (1 - discountPercent / 100)).toFixed(2);
    const bundlePrice = (basePrice * 0.55).toFixed(2); // ~45% off for bundles
    
    return {
      webPrice,
      monthPrice, 
      bundlePrice,
      discountPercent: `${discountPercent}%`
    };
  };

  const saveContact = () => {
    if (!clientProfile.name || !clientProfile.organization) {
      setError('Please provide at least name and organization to save contact');
      return;
    }
    
    const newContact = {
      id: Date.now(),
      ...clientProfile,
      savedAt: new Date().toISOString()
    };
    
    setSavedContacts(prev => [newContact, ...prev]);
    alert(`${clientProfile.name} saved successfully!`);
  };

  const loadContact = (contactId) => {
    const contact = savedContacts.find(c => c.id === contactId);
    if (contact) {
      setClientProfile({
        name: contact.name,
        title: contact.title,
        organization: contact.organization,
        initialCourse: contact.initialCourse,
        urgency: contact.urgency
      });
      setSelectedContactId(contactId);
    }
  };

  const deleteContact = (contactId) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      setSavedContacts(prev => prev.filter(c => c.id !== contactId));
      if (selectedContactId === contactId) {
        setSelectedContactId(null);
      }
    }
  };
    if (!clientProfile.title || !clientProfile.organization) {
      setError('Please provide at least Job Title and Organization');
      return;
    }

    setIsGeneratingCourses(true);
    setError(null);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 3000,
          messages: [{
            role: "user",
            content: `You are an expert training sales consultant. Analyze this client and provide strategic course recommendations using critical thinking.

**Client Profile:**
- Name: ${clientProfile.name || 'Professional'}
- Title: ${clientProfile.title}
- Organization: ${clientProfile.organization}
- Initial Interest: ${clientProfile.initialCourse || 'Not specified'}
- Urgency: ${clientProfile.urgency}

**Critical Thinking Analysis Required:**
1. What are the typical pain points for someone in this role?
2. What skills gaps exist in their industry/sector?
3. What's the logical learning progression?
4. What would their manager/board want to see them develop?
5. What compliance or certification requirements might they have?

**Available Course Categories:**
- Leadership & Management (CAD $2,500-5,000)
- IT Service Management (ITIL, ITSM, CAD $3,000-4,500) 
- Project Management (PMP, PRINCE2, CAD $4,000-7,000)
- Cybersecurity (Security+, CISSP, CAD $3,500-8,000)
- Change Management (CAD $3,000-4,500)
- Data Analytics (CAD $3,500-6,000)
- Agile/Scrum (CAD $2,500-4,000)
- Business Analysis (CAD $3,000-5,500)
- Risk Management (CAD $3,000-4,500)
- Digital Transformation (CAD $3,000-5,000)

**Response Format - ONLY JSON:**
{
  "primaryRecommendation": {
    "courseName": "specific course name",
    "duration": "X days",
    "basePrice": 2995,
    "priority": "Critical",
    "rationale": "why this is perfect for them",
    "businessCase": "ROI and business justification"
  },
  "strategicPath": [
    {
      "courseName": "course name",
      "timing": "immediate/3-6 months/6-12 months",
      "basePrice": 3495,
      "rationale": "why this fits the learning journey"
    }
  ],
  "teamExpansion": [
    {
      "courseName": "course for their team", 
      "teamSize": "5-10 people",
      "basePrice": 2795,
      "businessImpact": "organizational benefit"
    }
  ]
}`
          }]
        })
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      let text = data?.content?.[0]?.text || '';
      
      if (text.includes('```json')) {
        text = text.split('```json')[1].split('```')[0];
      } else if (text.includes('```')) {
        text = text.split('```')[1].split('```')[0];
      }
      
      const recommendations = JSON.parse(text.trim());
      setCourseRecommendations(recommendations);
      
    } catch (error) {
      setError(`Failed to generate recommendations: ${error.message}`);
    } finally {
      setIsGeneratingCourses(false);
    }
  };

  const generateSpokenEmail = () => {
    setIsGeneratingSpoken(true);
    
    const primaryCourse = courseRecommendations.primaryRecommendation?.courseName || clientProfile.initialCourse || 'Professional Development Training';
    const pricing = calculatePricing(courseRecommendations.primaryRecommendation?.basePrice);
    const clientName = clientProfile.name || 'there';
    
    const today = new Date();
    const friday = new Date(today);
    friday.setDate(today.getDate() + (5 - today.getDay()));
    const expiryString = friday.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    // More natural, conversational email using better sales psychology
    const template = `Hi ${clientName},<br><br>

It was such a pleasure talking with you today! I'm genuinely excited about what ${primaryCourse} could do for your team at ${clientProfile.organization}.<br><br>

You mentioned the challenges you're facing with ${clientProfile.organization.includes('Transport') ? 'keeping up with new service delivery standards' : 'modernizing your processes'}, and honestly, this training feels like a perfect fit. I've seen similar teams make incredible progress after this certification.<br><br>

As promised, here's your pricing breakdown:<br><br>

<table border="1" cellpadding="12" cellspacing="0" style="border-collapse: collapse; width: 100%; max-width: 700px; border: 1px solid #ddd; font-family: Arial, sans-serif;">
  <tr style="background-color: #f8f9fa;">
    <th style="text-align: left; font-weight: bold; padding: 12px; border: 1px solid #ddd; background-color: #e9ecef;">Training</th>
    <th style="text-align: left; font-weight: bold; padding: 12px; border: 1px solid #ddd; background-color: #e9ecef;">Format</th>
    <th style="text-align: left; font-weight: bold; padding: 12px; border: 1px solid #ddd; background-color: #e9ecef;">Regular Price</th>
    <th style="text-align: left; font-weight: bold; padding: 12px; border: 1px solid #ddd; background-color: #e9ecef;">Your Price</th>
  </tr>
  <tr>
    <td style="padding: 12px; border: 1px solid #ddd;">${primaryCourse}<br><small style="color: #666;">2 days • Includes certification & exam</small></td>
    <td style="padding: 12px; border: 1px solid #ddd;">Online Instructor-Led<br><small style="color: #666;">Live, not recorded</small></td>
    <td style="padding: 12px; border: 1px solid #ddd; text-decoration: line-through; color: #999;">CAD ${pricing.webPrice}</td>
    <td style="padding: 12px; border: 1px solid #ddd; background-color: #e8f5e8;"><strong style="color: #2d5016;">CAD ${pricing.monthPrice}</strong><br><span style="color: #d63384; font-weight: bold;">You save ${pricing.discountPercent}!</span></td>
  </tr>
</table><br>

<strong style="color: #0066cc;">👉 <a href="#" style="color: #0066cc; text-decoration: none;">Book your spot here</a></strong> (this link is ready to go)<br><br>

Just a heads up - this pricing is only good until <strong>${expiryString} at 3 PM EST</strong>. I know that sounds pushy, but it's genuinely when our monthly pricing window closes. The good news? You can book now and we'll work together to find training dates that work for your schedule (you've got up to a year to decide).<br><br>

Here's what you're getting:<br>
✓ Live instruction with one of our certified experts (not a recording)<br>
✓ All materials, exam fees, and certification included<br>
✓ Government procurement compliant (Standing Offer E60ZH-140001/079/ZH)<br>
✓ Ongoing support - before, during, and after training<br>
✓ Professional Development Units for your continuing education<br><br>

Based on what you shared about ${clientProfile.organization.includes('Transport') ? 'wanting to improve service efficiency' : 'the challenges your team is facing'}, I honestly think this training will pay for itself within a few months. I've seen it happen with other departments.<br><br>

I'll touch base with you on ${expiryString} morning to see if you need anything else before the deadline. In the meantime, feel free to call or email me with any questions - I'm here to help make this as easy as possible.<br><br>

Talk soon!<br><br>

[Your Name]<br>
The Knowledge Academy<br>
📞 [Your Direct Number]<br>
📧 [Your Email]`;

    setSpokenEmail(template);
    setIsGeneratingSpoken(false);
  };

  const generateColdEmail = () => {
    setIsGeneratingCold(true);
    
    const primaryCourse = courseRecommendations.primaryRecommendation?.courseName || clientProfile.initialCourse || 'Professional Development Training';
    const pricing = calculatePricing(courseRecommendations.primaryRecommendation?.basePrice);
    const clientName = clientProfile.name || 'there';

    // More consultative, value-focused cold outreach
    const template = `Hi ${clientName},<br><br>

I hope this email finds you well! I'm reaching out because I've been working with a lot of ${clientProfile.organization.includes('Canada') ? 'federal departments' : 'organizations'} lately, and I keep hearing the same thing: <strong>teams are struggling to keep up with the pace of change</strong> in ${primaryCourse.includes('ITIL') ? 'IT service management' : 'their field'}.<br><br>

I'm curious - is this something ${clientProfile.organization} is dealing with too?<br><br>

The reason I ask is that we just wrapped up some training with ${clientProfile.organization.includes('Transport') ? 'Public Safety Canada' : 'similar departments'}, and the results have been pretty remarkable. Their team lead told me they're seeing 30% faster resolution times and way less frustration from their end users.<br><br>

I don't know if ${primaryCourse} would be a fit for your team, but I thought it might be worth a conversation. Here's what we're seeing with departments like yours:<br><br>

<div style="background-color: #f8f9fa; padding: 20px; border-left: 4px solid #007bff; margin: 20px 0;">
<h4 style="margin: 0 0 10px 0; color: #333;">${primaryCourse} - Results from Similar Departments:</h4>
<ul style="margin: 0; padding-left: 20px; color: #555;">
<li><strong>40% improvement</strong> in process efficiency (Health Canada)</li>
<li><strong>Reduced escalations</strong> by 25% (Public Works)</li>
<li><strong>Team confidence</strong> significantly increased across the board</li>
</ul>
</div>

The training itself is pretty straightforward - 2 days, live online instruction, and everything's included (materials, certification, exam). We're approved under the government's Standing Offer, so procurement is easy.<br><br>

Here's the thing though - I'm not sure if the timing is right for your team, or if this is even on your radar. That's why I thought I'd just reach out and see.<br><br>

Would you be up for a quick 15-minute call sometime this week? I'd love to learn more about what challenges you're facing and see if there might be a fit. Even if there isn't, you might find our benchmarking data interesting - we've worked with ${clientProfile.organization.includes('Transport') ? '12 federal departments' : 'a lot of similar organizations'} this year.<br><br>

What does your calendar look like?<br><br>

Best,<br><br>

[Your Name]<br>
Training Consultant<br>
The Knowledge Academy<br>
📞 [Direct Line]<br>
📧 [Email]<br><br>

P.S. If you're not the right person for this conversation, I'd really appreciate it if you could point me toward whoever handles training decisions for your team. Thanks!`;

    setColdEmail(template);
    setIsGeneratingCold(false);
  };

  const copyToClipboard = (htmlContent) => {
    if (navigator.clipboard && window.ClipboardItem) {
      const textContent = htmlContent.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ');
      const htmlBlob = new Blob([htmlContent], { type: 'text/html' });
      const textBlob = new Blob([textContent], { type: 'text/plain' });
      const clipboardItem = new ClipboardItem({
        'text/html': htmlBlob,
        'text/plain': textBlob
      });
      
      navigator.clipboard.write([clipboardItem]).then(() => {
        alert('Email copied with formatting! Paste into your email client.');
      }).catch(() => {
        navigator.clipboard.writeText(textContent);
        alert('Email copied as plain text!');
      });
    } else {
      const textContent = htmlContent.replace(/<[^>]*>/g, '');
      navigator.clipboard.writeText(textContent);
      alert('Email copied!');
    }
  };

  const toggleEventTask = (eventId, taskIndex) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? {
            ...event,
            tasks: event.tasks.map((task, index) => 
              index === taskIndex ? { ...task, completed: !task.completed } : task
            )
          }
        : event
    ));
  };

  const toggleBidTask = (bidId, taskIndex) => {
    setBids(prev => prev.map(bid => 
      bid.id === bidId 
        ? {
            ...bid,
            tasks: bid.tasks.map((task, index) => 
              index === taskIndex ? { ...task, completed: !task.completed } : task
            )
          }
        : bid
    ));
  };

  const getStageColor = (stage) => {
    const colors = {
      'Initial Contact': 'bg-gray-500',
      'Proposal Development': 'bg-blue-500',
      'Proposal Sent': 'bg-yellow-500',
      'Negotiation': 'bg-orange-500',
      'Won': 'bg-green-500',
      'Lost': 'bg-red-500'
    };
    return colors[stage] || 'bg-gray-500';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Confirmed': 'bg-green-500/20 text-green-300 border-green-500/30',
      'Watchlist': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      'Cancelled': 'bg-red-500/20 text-red-300 border-red-500/30'
    };
    return colors[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
  };

  // Dashboard calculations
  const dashboardStats = useMemo(() => {
    const totalRevenue = events.length > 0 ? events.filter(e => e.status === 'Confirmed').reduce((sum, e) => sum + e.revenue, 0) : 0;
    const totalBidValue = bids.length > 0 ? bids.reduce((sum, b) => sum + b.value, 0) : 0;
    const avgProbability = bids.length > 0 ? bids.reduce((sum, b) => sum + b.probability, 0) / bids.length : 0;
    const upcomingEvents = events.length > 0 ? events.filter(e => new Date(e.date) > new Date()).length : 0;
    
    return { totalRevenue, totalBidValue, avgProbability, upcomingEvents };
  }, [events, bids]);

  const tabs = [
    { id: 'upsells', name: 'Course Intelligence', icon: TrendingUp },
    { id: 'events', name: 'Event Tracking', icon: Calendar },
    { id: 'bids', name: 'Bid Management', icon: Target },
    { id: 'emails', name: 'Email Templates', icon: Mail }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Header */}
      <header className="bg-gray-800 shadow-lg border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-purple-600 rounded-lg px-6 py-3">
                <span className="text-white text-xl">
                  <span className="font-light italic">the</span>
                  <span className="font-normal">knowledge</span>
                  <span className="font-light italic">academy</span>
                </span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-white">Sales Intelligence Platform</h1>
                <p className="text-gray-400 text-sm">AI-Powered Training Solutions</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-green-400">CAD ${dashboardStats.totalRevenue.toLocaleString()}</p>
                  <p className="text-xs text-gray-400">Confirmed Revenue</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-400">CAD ${dashboardStats.totalBidValue.toLocaleString()}</p>
                  <p className="text-xs text-gray-400">Pipeline Value</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-400'
                      : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Course Intelligence Tab */}
        {activeTab === 'upsells' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Client Input */}
            <div className="lg:col-span-1 space-y-6">
              {/* Contact Management */}
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-blue-400" />
                  Saved Contacts
                </h2>
                
                {savedContacts.length > 0 ? (
                  <div className="space-y-2 mb-4 max-h-32 overflow-y-auto">
                    {savedContacts.map((contact) => (
                      <div key={contact.id} className={`p-3 rounded border transition-colors cursor-pointer ${selectedContactId === contact.id ? 'border-blue-500 bg-blue-900/20' : 'border-gray-600 hover:border-gray-500'}`}>
                        <div className="flex justify-between items-center">
                          <div onClick={() => loadContact(contact.id)} className="flex-1">
                            <p className="font-medium text-white text-sm">{contact.name}</p>
                            <p className="text-xs text-gray-400">{contact.title} • {contact.organization}</p>
                          </div>
                          <button
                            onClick={() => deleteContact(contact.id)}
                            className="text-red-400 hover:text-red-300 p-1"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm mb-4">No saved contacts yet.</p>
                )}
              </div>

              {/* Client Profile Input */}
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-white flex items-center">
                    <User className="w-5 h-5 mr-2 text-blue-400" />
                    Client Profile
                  </h2>
                  {clientProfile.name && clientProfile.organization && (
                    <button
                      onClick={saveContact}
                      className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 flex items-center"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Save
                    </button>
                  )}
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Contact Name</label>
                    <input
                      type="text"
                      value={clientProfile.name}
                      onChange={(e) => setClientProfile(prev => ({...prev, name: e.target.value}))}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-white"
                      placeholder="Sarah Johnson"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Job Title *</label>
                    <input
                      type="text"
                      value={clientProfile.title}
                      onChange={(e) => setClientProfile(prev => ({...prev, title: e.target.value}))}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-white"
                      placeholder="Director of IT"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Organization *</label>
                    <input
                      type="text"
                      value={clientProfile.organization}
                      onChange={(e) => setClientProfile(prev => ({...prev, organization: e.target.value}))}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-white"
                      placeholder="Transport Canada"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Initial Course Interest</label>
                    <input
                      type="text"
                      value={clientProfile.initialCourse}
                      onChange={(e) => setClientProfile(prev => ({...prev, initialCourse: e.target.value}))}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-white"
                      placeholder="ITIL Foundation"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Urgency</label>
                    <select
                      value={clientProfile.urgency}
                      onChange={(e) => setClientProfile(prev => ({...prev, urgency: e.target.value}))}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-white"
                    >
                      <option value="low">Low - Exploring options</option>
                      <option value="medium">Medium - Planning for Q2</option>
                      <option value="high">High - Need training ASAP</option>
                    </select>
                  </div>
                  
                  <button
                    onClick={generateCourseRecommendations}
                    disabled={isGeneratingCourses || !clientProfile.title || !clientProfile.organization}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed font-medium flex items-center justify-center transition-colors"
                  >
                    {isGeneratingCourses ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Star className="w-4 h-4 mr-2" />
                        Generate Recommendations
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-3 space-y-6">
              {courseRecommendations.primaryRecommendation && (
                <>
                  {/* Primary Recommendation */}
                  <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-yellow-500" />
                      Primary Recommendation
                    </h3>
                    
                    <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-lg p-4 border border-blue-700/50">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-white">{courseRecommendations.primaryRecommendation.courseName}</h4>
                          <p className="text-sm text-gray-400">{courseRecommendations.primaryRecommendation.duration}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-green-400">CAD ${courseRecommendations.primaryRecommendation.basePrice?.toLocaleString()}</p>
                          <span className="bg-red-900/50 text-red-300 text-xs px-2 py-1 rounded-full border border-red-700/50">Critical Priority</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-300 mb-2">{courseRecommendations.primaryRecommendation.rationale}</p>
                      <div className="bg-yellow-900/30 border border-yellow-700/50 rounded p-3">
                        <p className="text-xs text-yellow-300">
                          <strong>Business Case:</strong> {courseRecommendations.primaryRecommendation.businessCase}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Strategic Learning Path */}
                  {courseRecommendations.strategicPath && (
                    <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                        <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                        Strategic Learning Path
                      </h3>
                      <div className="space-y-3">
                        {courseRecommendations.strategicPath.map((course, index) => (
                          <div key={index} className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg border border-gray-600">
                            <div>
                              <h4 className="font-medium text-white">{course.courseName}</h4>
                              <p className="text-sm text-gray-400">{course.rationale}</p>
                              <span className="text-xs text-blue-400 font-medium">{course.timing}</span>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-white">CAD ${course.basePrice?.toLocaleString()}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Team Expansion */}
                  {courseRecommendations.teamExpansion && (
                    <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                        <Users className="w-5 h-5 mr-2 text-purple-400" />
                        Team Training Opportunities
                      </h3>
                      <div className="space-y-3">
                        {courseRecommendations.teamExpansion.map((course, index) => (
                          <div key={index} className="flex items-center justify-between p-4 bg-purple-900/20 rounded-lg border border-purple-700/50">
                            <div>
                              <h4 className="font-medium text-white">{course.courseName}</h4>
                              <p className="text-sm text-gray-400">{course.businessImpact}</p>
                              <span className="text-xs text-purple-400 font-medium">Recommended for: {course.teamSize}</span>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-white">CAD ${course.basePrice?.toLocaleString()}</p>
                              <p className="text-xs text-gray-400">per person</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {error && (
                <div className="bg-red-900/50 border border-red-700/50 rounded-lg p-4">
                  <div className="flex">
                    <AlertCircle className="w-5 h-5 text-red-400 mr-3 mt-0.5" />
                    <p className="text-sm text-red-300">{error}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Event Tracking Tab */}
        {activeTab === 'events' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Event Tracking</h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center transition-colors">
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.length > 0 ? events.map((event) => {
                const completedTasks = event.tasks.filter(t => t.completed).length;
                const taskProgress = event.tasks.length > 0 ? (completedTasks / event.tasks.length) * 100 : 0;
                
                return (
                  <div key={event.id} className="bg-gray-800 rounded-lg border border-gray-700 p-6 transition-all hover:border-gray-600">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{event.course}</h3>
                        <p className="text-sm text-gray-400">{event.client} • {event.company}</p>
                        <p className="text-xs text-gray-500 mt-1">Event #{event.eventNumber}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-gray-400">Revenue</p>
                        <p className="text-lg font-bold text-green-400">CAD ${event.revenue.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Duration</p>
                        <p className="text-white">{event.duration} days</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-gray-400">Start Date</p>
                        <p className="text-white">{event.date} at {event.time}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-medium text-gray-300">Task Progress</p>
                        <p className="text-xs text-gray-400">{completedTasks}/{event.tasks.length}</p>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all" 
                          style={{ width: `${taskProgress}%` }}
                        ></div>
                      </div>
                      <div className="mt-3 space-y-2">
                        {event.tasks.map((task, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={task.completed}
                              onChange={() => toggleEventTask(event.id, index)}
                              className="h-4 w-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                            />
                            <span className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-300'}`}>
                              {task.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                      {event.hubspotLink && (
                        <a
                          href={event.hubspotLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 flex items-center text-sm"
                        >
                          <ExternalLink className="w-3 h-3 mr-1" />
                          HubSpot
                        </a>
                      )}
                      <div className="flex space-x-2">
                        <button className="text-gray-400 hover:text-white">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-gray-400 hover:text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              }) : (
                <div className="col-span-full bg-gray-800 rounded-lg border border-gray-700 p-12 text-center">
                  <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-300 mb-2">No Events Yet</h3>
                  <p className="text-gray-500 mb-4">Start tracking your training events and client interactions</p>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center mx-auto">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Event
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bid Management Tab */}
        {activeTab === 'bids' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Bid Management</h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center transition-colors">
                <Plus className="w-4 h-4 mr-2" />
                Add Bid
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
              {['Initial Contact', 'Proposal Development', 'Proposal Sent', 'Negotiation'].map((stage) => {
                const stageBids = bids.filter(bid => bid.stage === stage);
                const stageValue = stageBids.reduce((sum, bid) => sum + bid.value, 0);
                
                return (
                  <div key={stage} className="bg-gray-800 rounded-lg border border-gray-700 p-4">
                    <h3 className="font-medium text-white mb-2">{stage}</h3>
                    <p className="text-2xl font-bold text-white">CAD ${stageValue.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">{stageBids.length} bids</p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {bids.length > 0 ? bids.map((bid) => {
                const completedTasks = bid.tasks.filter(t => t.completed).length;
                const taskProgress = bid.tasks.length > 0 ? (completedTasks / bid.tasks.length) * 100 : 0;
                
                return (
                  <div key={bid.id} className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{bid.course}</h3>
                        <p className="text-sm text-gray-400">{bid.client}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStageColor(bid.stage)}`}>
                        {bid.stage}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-gray-400">Value</p>
                        <p className="text-lg font-bold text-white">CAD ${bid.value.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Probability</p>
                        <div className="flex items-center space-x-2">
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full" 
                              style={{ width: `${bid.probability}%` }}
                            ></div>
                          </div>
                          <span className="text-white text-sm">{bid.probability}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-medium text-gray-300">Task Progress</p>
                        <p className="text-xs text-gray-400">{completedTasks}/{bid.tasks.length}</p>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2 mb-3">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all" 
                          style={{ width: `${taskProgress}%` }}
                        ></div>
                      </div>
                      <div className="space-y-2">
                        {bid.tasks.map((task, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={task.completed}
                              onChange={() => toggleBidTask(bid.id, index)}
                              className="h-4 w-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500"
                            />
                            <span className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-300'}`}>
                              {task.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-sm text-gray-400 mb-4">
                      <p><strong>Next Action:</strong> {bid.nextAction}</p>
                      <p><strong>Days Left:</strong> <span className={bid.daysLeft <= 7 ? 'text-red-400' : bid.daysLeft <= 21 ? 'text-yellow-400' : 'text-green-400'}>{bid.daysLeft} days</span></p>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <button className="text-gray-400 hover:text-white">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              }) : (
                <div className="col-span-full bg-gray-800 rounded-lg border border-gray-700 p-12 text-center">
                  <Target className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-300 mb-2">No Bids Yet</h3>
                  <p className="text-gray-500 mb-4">Start tracking your sales pipeline and opportunities</p>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center mx-auto">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Bid
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Email Templates Tab */}
        {activeTab === 'emails' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Spoken To Email */}
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Phone className="w-5 h-5 mr-2 text-green-400" />
                "Spoken To" Follow-up Email
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                Professional post-call follow-up with booking urgency and social proof
              </p>
              
              <button
                onClick={generateSpokenEmail}
                disabled={isGeneratingSpoken || !courseRecommendations.primaryRecommendation}
                className="w-full px-4 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed font-medium flex items-center justify-center mb-4 transition-colors"
              >
                {isGeneratingSpoken ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Generate Follow-up Email
                  </>
                )}
              </button>

              {spokenEmail && (
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <p className="font-medium text-gray-300">Generated Email:</p>
                    <button
                      onClick={() => copyToClipboard(spokenEmail)}
                      className="px-3 py-1 bg-gray-700 text-gray-300 rounded text-sm hover:bg-gray-600 flex items-center transition-colors"
                    >
                      <Copy className="w-3 h-3 mr-1" />
                      Copy
                    </button>
                  </div>
                  <div className="bg-white rounded p-4 max-h-96 overflow-y-auto border">
                    <div 
                      className="text-xs text-gray-800"
                      dangerouslySetInnerHTML={{ __html: spokenEmail }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Cold Outreach Email */}
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Mail className="w-5 h-5 mr-2 text-blue-400" />
                Cold Outreach Email
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                Consultative outreach focused on value and industry insights
              </p>
              
              <button
                onClick={generateColdEmail}
                disabled={isGeneratingCold || !courseRecommendations.primaryRecommendation}
                className="w-full px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed font-medium flex items-center justify-center mb-4 transition-colors"
              >
                {isGeneratingCold ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Generate Outreach Email
                  </>
                )}
              </button>

              {coldEmail && (
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <p className="font-medium text-gray-300">Generated Email:</p>
                    <button
                      onClick={() => copyToClipboard(coldEmail)}
                      className="px-3 py-1 bg-gray-700 text-gray-300 rounded text-sm hover:bg-gray-600 flex items-center transition-colors"
                    >
                      <Copy className="w-3 h-3 mr-1" />
                      Copy
                    </button>
                  </div>
                  <div className="bg-white rounded p-4 max-h-96 overflow-y-auto border">
                    <div 
                      className="text-xs text-gray-800"
                      dangerouslySetInnerHTML={{ __html: coldEmail }}
                    />
                  </div>
                </div>
              )}
            </div>

            {!courseRecommendations.primaryRecommendation && (
              <div className="lg:col-span-2 bg-gray-700/50 rounded-lg p-8 text-center border border-gray-600">
                <MessageSquare className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-300 mb-2">Generate Course Recommendations First</h4>
                <p className="text-gray-400">
                  Go to the Course Intelligence tab and generate recommendations to unlock personalized email templates.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainingSalesIntelligence;